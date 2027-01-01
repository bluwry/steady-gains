# Steady Gains — Android project (v5.2)

An offline-first Android app project for the Steady Gains 30-day food and training planner.

## What is included

- A self-contained Android app shell (Java + Android WebView) with the planner and all recipe photos bundled inside the APK.
- No runtime network access and no INTERNET permission.
- English and easy French, including larger-text mode.
- Five priorities: Maximum Results, Nutrition First, Budget First, Time First and Family Balance.
- 30 days of meals, 16 recipes, training sessions, shopping list and progress tracking.
- Recipe favourites, quick meal swaps, and an action to add a recipe's ingredients to the shopping list.
- A corrected 30-day rotation: each priority has 30 non-repeating lunch/dinner pairings.
- Recipe safety notes: poultry to 74°C, ground beef to 71°C, and whole lamb cuts to at least 63°C followed by a 3-minute rest.
- Native Android file pickers for backup export/import and Android's print dialog.
- Backups from v3 and v4 can be restored in v5. Export a backup from the previous version, install this app, then use **Restore backup**.

## Build an APK

This environment did not have the Android SDK, Android Gradle Plugin cache, or network access, so it could not compile or sign an APK here. The complete Android Studio project is provided instead; it can be built on a machine with Android Studio installed or through the included GitHub Actions workflow.

1. Install a current Android Studio release and its Android SDK Platform 35. Use JDK 17 (Android Studio's bundled JBR is fine).
2. Open this `SteadyGainsAndroid` folder in Android Studio.
3. Allow Gradle sync to download Android Gradle Plugin 8.7.3 and Gradle 8.9 if asked. The project pins Gradle 8.9. The included GitHub Actions workflow installs Gradle directly; the project does not rely on a wrapper JAR.
4. Select **Build → Build Bundle(s) / APK(s) → Build APK(s)**, or run `gradle --no-daemon assembleDebug` with Gradle 8.9 installed.
5. Android Studio will create the debug APK at:

   `app/build/outputs/apk/debug/app-debug.apk`

6. Copy the APK to your Android phone, open it, and allow installation from that file manager when Android asks.

The debug APK is a debug build that Android signs with the standard debug key. It can be installed directly on your own phone. The debug build has the application ID `com.steadygains.app.debug`. For a release build, choose the `release` variant and create your own signing key in **Build → Generate Signed Bundle / APK**. Keep that key safe; it is required for future updates to the same installed app.

### Cloud build option

A GitHub Actions workflow is included at `.github/workflows/build-apk.yml`. Push this project to GitHub or run **Build Android APK** from the Actions tab. The workflow checks the JavaScript syntax and bundled assets, builds the debug APK, and publishes the `steady-gains-debug-apk` artifact. This produces a debug-installable APK; a Play Store release still needs your own signing key.

## Existing progress / backup

The app stores progress locally in the Android WebView profile. Android storage is separate from Chrome's storage, so export the old app's JSON backup before switching. The restore screen accepts that file and migrates the existing profile and checkmarks; newer features (favourites, custom shopping items, meal swaps and the month overview) are added as you use them.

## Important implementation note

The installable package is a native Android APK with an Android activity, launcher icon, Android file access and print integration. The planner screens themselves are rendered locally in Android WebView from bundled HTML/CSS/JavaScript using AndroidX WebViewAssetLoader and a stable app-local HTTPS origin. This keeps the existing rich planner responsive and lets all features work offline; it is not a fully rewritten Jetpack Compose interface.

## Version 5 improvements

- Month overview now totals completed meals, planned training sessions and fully checked days.
- Shopping list accepts custom items and can be copied as a plain-text checklist.
- Search ignores common French accents, making recipe lookup less fussy.
- Imported backups are normalized before use so malformed or older optional fields do not break the planner.
- Android Back closes the open recipe first, then returns to the month view before leaving the app.
- Keyboard focus and reduced-motion preferences are respected.

## Safety and accuracy notes

- Recipe protein figures are rough estimates, not lab values or individual nutrition advice.
- Use a food thermometer when unsure about meat doneness; poultry instructions specify 74°C and ground beef instructions should specify 71°C.
- Training guidance is deliberately gradual. Stop movements that cause sharp pain.


## Version 5.2 improvements

- Removing a custom shopping item now preserves the checked state of the remaining items instead of clearing the entire custom checklist.
- Recipe search waits briefly for typing to pause before rebuilding the recipe grid, avoiding unnecessary redraws while entering a query.
- Recipe thumbnails decode asynchronously, and WebView timers pause while the app is in the background to reduce unnecessary work and battery use.

## Version 5.1 improvements

- Recipe dialogs now move keyboard focus into the dialog, keep Tab navigation inside it, and return focus to the recipe button when closed.
- Restored custom shopping lists are de-duplicated and normalized, with a hard 60-item limit.
- Adding recipe ingredients now respects the same 60-item limit and avoids duplicate entries.
- Added a repeatable Node-based project validation script and wired it into the APK workflow.
