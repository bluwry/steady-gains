# Build and verification status — v5.0

## Included in this release

- Offline-first Android WebView app with locally bundled recipe imagery.
- English and French, including a larger-text option.
- Five meal-plan priorities and a 30-day rotation.
- Recipe search, favourites, meal swaps and ingredient-to-shopping-list actions.
- New month overview for meal, training and full-day check-ins.
- New custom shopping items and copy-as-text shopping checklist.
- Safer backup normalization for older or incomplete backup files.
- Android Back navigation closes a recipe, then returns to the month view.
- Reduced-motion and keyboard focus support.
- No INTERNET permission is declared.

## Local checks

- JavaScript syntax check: run `node --check app/src/main/assets/www/app.js`.
- Asset integrity is checked by the GitHub Actions workflow before the Android build.
- Recipe/mode integrity and food-safety checks carried forward from v4.0.

## Cloud build

The workflow installs Gradle 8.9 directly through `gradle/actions/setup-gradle@v4`, so it does not require the missing `gradle-wrapper.jar`. It builds `assembleDebug` and uploads `steady-gains-debug-apk` as a GitHub Actions artifact.

The APK is only considered built after the Actions run completes successfully and the artifact is present.


## v5.1 work in this revision

- Recipe dialog keyboard focus is managed accessibly (initial focus, focus containment, focus restoration).
- Custom shopping list normalization de-duplicates entries and enforces a 60-item cap; recipe ingredient imports use the same cap.
- Added `scripts/validate-project.mjs` to check required Android files, JavaScript syntax, bundled assets and key UI elements before building.
- Android app version is now 5.1.0 (versionCode 6).
- Local validation passed. APK compilation still requires Android SDK + Gradle; GitHub Actions is configured to build it.
