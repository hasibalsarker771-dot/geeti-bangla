# গীতি in the Play Store and App Store

## First
1. Put the server online (DEPLOY.md in the Geeti-server folder), then write its address in `server.txt`.
2. Fill in `GEETI_CONTACT` in `www/config.js` and in the server's `site/config.js`.
3. `app.geeti.bangla` is the app's permanent ID. Change it before the first upload or never (capacitor.config.json, android/app/build.gradle, strings.xml, and in Xcode).

## Android, without installing anything
1. Make a private GitHub repository and upload this folder (without node_modules).
2. Open Actions, "Android app", Run workflow. After it finishes, download **Geeti-apk**. That .apk can be sent to people directly.
3. For the Play Store, make a signing key once on your Mac and keep it safe. Without it you cannot update the app.
   `keytool -genkey -v -keystore geeti.jks -alias geeti -keyalg RSA -keysize 2048 -validity 10000`
   Save two repository secrets: `KEYSTORE_PASSWORD`, and `KEYSTORE_BASE64` (the output of `base64 -i geeti.jks`). Run the workflow again and download **Geeti-play-store** (.aab).
4. In Play Console: create the app, paste `store/listing.txt`, add the pictures in `store/`, upload the .aab to closed testing.

## iPhone, on your Mac
1. Install Xcode and Node.js 24. In this folder run `npm install`, then `npm run sync`, then `npm run ios`.
2. In Xcode choose your Apple Developer team under Signing, then Product, Archive, Distribute App.
3. In App Store Connect add the listing and the pictures, then send it for review.

## Each update
Raise versionCode and versionName in android/app/build.gradle, and the version in Xcode, then repeat.
