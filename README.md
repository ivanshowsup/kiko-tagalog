# Kiko: spoken Tagalog for kids (Android)

A carabao named Kiko teaches grade-school kids to speak Tagalog: 7 short lessons with words to hear and say, a picture game and a guided conversation by voice or tap.

- No accounts, no ads; stars stay on the device. The app saves no recordings. Android's speech service listens when the mic is tapped, and may use the internet.
- Android 10 or newer. The spoken voice needs the phone's Filipino voice data.

## Build
`ANDROID_HOME=/path/to/sdk sh build.sh` (platform 36, build-tools, JDK 17+, Node) gives `out/kiko.apk`.

Lessons are in `app/lessons.js`. For an update, raise `versionCode` in `AndroidManifest.xml`. It installs over the old one only if signed with the same `kiko.keystore`, which is not committed.
