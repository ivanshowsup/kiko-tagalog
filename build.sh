#!/bin/sh
# Builds out/kiko.apk. Needs ANDROID_HOME with platform 36 and build-tools, and JDK 17+.
set -e
cd "$(dirname "$0")"
: "${ANDROID_HOME:?set ANDROID_HOME to your Android SDK folder}"
# A new key cannot update an installed Kiko, so never make one by accident.
if [ ! -f kiko.keystore ] && [ "$NEW_KEY" != 1 ]; then
  echo "kiko.keystore is missing. Copy the original here, or run with NEW_KEY=1 for a first install." >&2
  exit 1
fi
BT="$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)"
JAR="$ANDROID_HOME/platforms/android-36/android.jar"
node test.js
rm -rf out && mkdir -p out/classes out/dex
"$BT/aapt2" compile --dir res -o out/res.zip
"$BT/aapt2" link -o out/base.apk -I "$JAR" --manifest AndroidManifest.xml -A app out/res.zip
javac -nowarn -Xlint:-options -source 17 -target 17 -classpath "$JAR" -d out/classes java/app/kiko/*.java
"$BT/d8" --min-api 29 --lib "$JAR" --output out/dex out/classes/app/kiko/*.class
(cd out/dex && zip -q ../base.apk classes.dex)
"$BT/zipalign" -f 4 out/base.apk out/aligned.apk
[ -f kiko.keystore ] || keytool -genkeypair -keystore kiko.keystore -storepass kikokiko -alias kiko -keyalg RSA -keysize 2048 -validity 10000 -dname CN=Kiko
"$BT/apksigner" sign --ks kiko.keystore --ks-pass pass:kikokiko --out out/kiko.apk out/aligned.apk
"$BT/apksigner" verify out/kiko.apk
echo "Built out/kiko.apk"
