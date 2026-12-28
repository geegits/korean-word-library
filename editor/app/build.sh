#!/bin/bash
# Makes "Miss Lee's Word Studio.app" in the project folder. It needs Apple's command line tools (xcode-select --install).
# Its identifier keeps the app's first name, so that macOS remembers its window and settings.
set -euo pipefail
cd "$(dirname "$0")/../.."
new=$(mktemp -d)
trap 'rm -rf "$new"' EXIT
app="$new/Miss Lee's Word Studio.app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources" "$new/icon.iconset"

swiftc -O -swift-version 5 editor/app/main.swift editor/app/microphone.swift -o "$app/Contents/MacOS/WordStudio"

# Each size, and one twice as sharp for Retina screens.
for size in 16 32 128 256; do
  sips -z $size $size docs/icon-512.png --out "$new/icon.iconset/icon_${size}x${size}.png" >/dev/null
  sips -z $((size * 2)) $((size * 2)) docs/icon-512.png --out "$new/icon.iconset/icon_${size}x${size}@2x.png" >/dev/null
done
cp docs/icon-512.png "$new/icon.iconset/icon_512x512.png"
iconutil -c icns "$new/icon.iconset" -o "$app/Contents/Resources/icon.icns"

plist="$app/Contents/Info.plist"
cat > "$plist" <<'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>Miss Lee's Word Studio</string>
  <key>CFBundleIdentifier</key><string>local.korean-word-library.edit-words</string>
  <key>CFBundleExecutable</key><string>WordStudio</string>
  <key>CFBundleIconFile</key><string>icon</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleShortVersionString</key><string>1.0</string>
  <key>LSMinimumSystemVersion</key><string>13.3</string>
  <key>NSHighResolutionCapable</key><true/>
  <key>NSAppTransportSecurity</key><dict><key>NSAllowsLocalNetworking</key><true/></dict>
  <key>NSDocumentsFolderUsageDescription</key><string>Your word sets are kept in a folder there.</string>
  <key>NSMicrophoneUsageDescription</key><string>So that you can record words and sounds in your own voice.</string>
  <key>NSDownloadsFolderUsageDescription</key><string>Worksheets you download are saved there.</string>
</dict>
</plist>
PLIST
plutil -insert ProjectFolder -string "$PWD" "$plist"
codesign --force --sign - "$app"

rm -rf "Miss Lee's Word Studio.app"
mv "$app" .
echo "Made Miss Lee's Word Studio.app"
