import { readFile, access } from 'node:fs/promises';
import { constants } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const root = process.cwd();
const required = [
  'app/src/main/AndroidManifest.xml',
  'app/src/main/java/com/steadygains/app/MainActivity.java',
  'app/src/main/assets/www/index.html',
  'app/src/main/assets/www/app.js',
  'app/build.gradle',
];
const fail = (message) => { console.error(`FAIL: ${message}`); process.exitCode = 1; };

for (const file of required) {
  try { await access(path.join(root, file), constants.R_OK); }
  catch { fail(`Required project file is missing: ${file}`); }
}

const jsPath = 'app/src/main/assets/www/app.js';
const jsCheck = spawnSync(process.execPath, ['--check', jsPath], { encoding: 'utf8' });
if (jsCheck.status !== 0) fail(`JavaScript syntax check failed:\n${jsCheck.stderr || jsCheck.stdout}`);

const html = await readFile('app/src/main/assets/www/index.html', 'utf8');
const js = await readFile(jsPath, 'utf8');
const htmlIds = new Set([...html.matchAll(/\\bid="([^"]+)"/g)].map(match => match[1]));
const jsSelectors = new Set([...js.matchAll(/\\$\\(['"]#([A-Za-z][\\w-]*)['"]\\)/g)].map(match => match[1]));
for (const id of jsSelectors) if (!htmlIds.has(id)) fail(`JavaScript references a missing HTML element: #${id}`);
const duplicateIds = [...htmlIds].filter(id => (html.match(new RegExp(`\\bid="${id}"`, 'g')) || []).length > 1);
for (const id of duplicateIds) fail(`HTML id must be unique: ${id}`);
const refs = new Set();
for (const match of js.matchAll(/(?:image|src):'([^']+\.(?:webp|png|svg))'/g)) refs.add(match[1]);
for (const match of html.matchAll(/(?:src|href)="(assets\/[^\"]+\.(?:webp|png|svg))"/g)) refs.add(match[1]);
for (const ref of refs) {
  const file = ref.startsWith('assets/') ? path.join('app/src/main/assets/www', ref) : path.join('app/src/main/assets/www/assets', ref);
  try { await access(file, constants.R_OK); }
  catch { fail(`Referenced asset is missing: ${file}`); }
}

const manifest = await readFile('app/src/main/AndroidManifest.xml', 'utf8');
if (!manifest.includes('com.steadygains.app.MainActivity')) fail('Launcher activity is not declared in the manifest.');
if (manifest.includes('android.permission.INTERNET')) fail('Offline-first app must not request internet access.');
if (!html.includes('id="recipeModal"')) fail('Recipe dialog markup is missing.');
if (!html.includes('<script src="app.js" defer></script>')) fail('The Android app must load the maintained external app.js bundle.');
if (html.includes('function renderAll()')) fail('A stale inline app script appears in index.html.');
for (const id of ['mealPicker','shoppingProgressBar','progressWeeks','shoppingCount']) if (!html.includes(`id="${id}"`)) fail(`Required UI element is missing: ${id}`);
if (!js.includes('function normalizeState(')) fail('Backup/state normalization is missing.');
if (!js.includes('function toggleWorkoutExercise(') || !js.includes('workoutChecks')) fail('Exercise-level workout progress is missing.');
if (!js.includes('function chooseMeal(') || !js.includes('function closeMealPicker(')) fail('Accessible meal replacement picker is missing.');
if (!js.includes('function renderProgressOverview(') || !js.includes('function renderShoppingProgress(')) fail('Progress dashboards are missing.');
if (!js.includes("const oldIndex=Number(match[1]);") || !js.includes("nextShop['custom-'+(oldIndex-1)]")) fail('Custom shopping item removal must preserve and reindex remaining checked items.');
if (!js.includes("setTimeout(()=>{recipeSearchTimer=null;renderRecipes()},90)")) fail('Recipe search debounce is missing.');
const activity = await readFile('app/src/main/java/com/steadygains/app/MainActivity.java', 'utf8');
if (!activity.includes('webView.pauseTimers()') || !activity.includes('webView.resumeTimers()')) fail('WebView lifecycle pause/resume handling is missing.');

if (process.exitCode) process.exit(process.exitCode);
console.log(`Project validation passed: ${required.length} core files, JavaScript syntax, ${refs.size} bundled asset references, Android launcher and recipe dialog.`);
