# Kiko: spoken Tagalog for kids (Android)

A carabao named Kiko teaches grade-school kids to speak Tagalog: 17 topics (118 words, including pronouns, verbs and prepositions), each with three levels: copy (words and answer sentences, a picture game, a guided conversation), recall (answer from picture hints) and talk (no hints). A daily review that brings words back before they fade. Nine short, respectful everyday conversations reuse the words, and a grown-ups screen shows which are solid and a line to try at dinner.

- A child can leave a lesson and pick it up again. The ❓ button reads instructions aloud in English.
- No accounts, no ads; stars, lesson progress and review history stay on the device. The app saves no recordings. Android's speech service listens when the mic is tapped, and may use the internet.
- Android 10 or newer. The spoken voice needs the phone's Filipino voice data.

## Test
`node test.js` checks the lessons and rules. `node ui-test.js` walks the screens in Chromium (needs Playwright).

## Build
`ANDROID_HOME=/path/to/sdk sh build.sh` (platform 36, build-tools, JDK 17+, Node) gives `out/kiko.apk`. For a first install with a new signing key, add `NEW_KEY=1`.

Lessons are in `app/lessons.js`, stories in `app/stories.js`. For an update, raise `versionCode` in `AndroidManifest.xml`. It installs over the old one only if signed with the same `kiko.keystore`, which is not committed.
