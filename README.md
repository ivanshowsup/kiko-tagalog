# Kiko: spoken Tagalog for kids (Android)

A carabao named Kiko teaches grade-school kids to speak Tagalog: 7 topics, each with three levels: copy (words and answer sentences, a picture game, a guided conversation), recall (answer from picture hints) and talk (no hints). What the child misses comes back in a short daily review. No Tagalog needed to start.

- No accounts, no ads; progress stays on the device. The app saves no recordings. Android's speech service listens when the mic is tapped, and may use the internet.
- Android 10 or newer. The spoken voice needs the phone's Filipino voice data.

## Test
`node test.js` checks the lessons and rules. `node ui-test.js` walks the screens in Chromium (needs Playwright).

## Build
`ANDROID_HOME=/path/to/sdk sh build.sh` (platform 36, build-tools, JDK 17+, Node) gives `out/kiko.apk`.

Lessons are in `app/lessons.js`. For an update, raise `versionCode` in `AndroidManifest.xml`. It installs over the old one only if signed with the same `kiko.keystore`, which is not committed.
