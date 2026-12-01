# Abhi YouTube — Android APK build

This React app is packaged for Android with Capacitor. The APK runs the bundled app and does not require Node.js, a terminal, or a development server on the phone. Internet access is required for RapidAPI search and online video playback.

## Build an APK with GitHub Actions

1. In the repository, open **Settings → Secrets and variables → Actions → New repository secret**.
2. Add a secret named `RAPID_API_KEY` with the value of `REACT_APP_RAPID_API_KEY` from your local `.env` file. Never commit `.env` or publish this key.
3. Open **Actions → Build Android APK → Run workflow**. A push to `main` or `android-apk-build` also triggers a build.
4. Open the completed workflow run and download the `abhi-youtube-debug-apk` artifact.
5. Extract the artifact ZIP, transfer `app-debug.apk` to your Android phone, and install it. If prompted, allow installation from that file manager or browser.

## Notes

- This is a debug/testing APK, not a Play Store release build.
- The RapidAPI key is compiled into the client app and can be extracted by anyone who obtains the APK. Use a restricted test key and quota. For public distribution, move API calls behind a backend proxy.
- Internet is required for search and video playback; this APK does not provide offline YouTube videos.
- Test on a real Android phone. Device-specific playback and WebView behavior still need verification.
