# Steady Gains — Android app (v6.0)

Steady Gains is an offline-first Android food and strength-training planner. The Android app uses a native Java activity and a bundled WebView interface; no network permission is required and the planner works without an internet connection.

## What's in the app

- A 30-day meal plan with five priorities: results, nutrition, budget, time and family balance.
- Recipe library with search, filters, favourites, detailed ingredients and cooking steps.
- Choose-your-own meal replacement instead of a blind random swap.
- Three full-body training sessions, now with persistent exercise-by-exercise checklists.
- Daily meal and training check-ins, month totals and a week-by-week consistency view.
- Shopping checklist with custom items, recipe ingredient import, checked-item progress and copy support.
- English and simple French, larger text, Android-safe-area layout and touch-friendly navigation.
- Local backup export and restore, with normalization for older backups.
- Native Android file picker, print integration, Android Back navigation and keyboard resize support.

## Build an APK

The repository includes a GitHub Actions workflow at `.github/workflows/build-apk.yml`.

1. Open the repository's **Actions** tab.
2. Run **Build Android APK**, or push/merge a change to `main`.
3. Wait for **Validate and build debug APK** to pass.
4. Download the `steady-gains-debug-apk` artifact from the successful run and extract `app-debug.apk`.

The debug APK is installable on Android. Its application ID is `com.steadygains.app.debug`. A Play Store release needs a separately generated signing key; keep that key safe for future updates.

## Local build

Requirements: JDK 17, Android SDK Platform 35 and Gradle 8.9.

```bash
node scripts/validate-project.mjs
gradle --no-daemon assembleDebug
```

Output: `app/build/outputs/apk/debug/app-debug.apk`.

## Data and privacy

Progress is stored locally in the app's WebView storage. It is not synced to an account or cloud service. Export a backup before clearing app data or moving to another device. The app requests no internet permission.

## Safety

Food protein figures are estimates. Use a food thermometer where appropriate: poultry 74°C and ground beef 71°C. Training suggestions are general guidance; start comfortably, use controlled form and stop if a movement causes sharp pain.