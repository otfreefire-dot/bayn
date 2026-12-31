#!/bin/bash
# Builds the app for the simulator, opens it on a few pages and keeps pictures and logs.
O="$RUNNER_TEMP/out"; mkdir -p "$O"; exec > >(tee "$O/log.txt") 2>&1
cd "$(dirname "$0")"; xcodebuild -version; which xcodegen || brew install -q xcodegen; xcodegen generate || exit 1
for u in verses.quran.foundation/{Alafasy,Sudais,Shuraym,Minshawi/Murattal,AbdulBaset/Murattal}/mp3/112001.mp3 verses.quran.com/Alafasy/mp3/112001.mp3 mirrors.quranicaudio.com/everyayah/Husary_64kbps/112001.mp3 download.quranicaudio.com/quran/yasser_ad-dussary//112.mp3; do curl -sL -o /dev/null -w "$u %{http_code} %{content_type} %{size_download}\n" "https://$u"; done
xcodebuild -project Bayn.xcodeproj -scheme Bayn -configuration Debug -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' -derivedDataPath "$RUNNER_TEMP/dd" ONLY_ACTIVE_ARCH=YES ARCHS=arm64 build > "$O/build.txt" 2>&1; R=$?
grep -E "(error|warning): |BUILD" "$O/build.txt" | sort -u | head -60; tail -c 60000 "$O/build.txt" > "$O/b" && mv "$O/b" "$O/build.txt"; [ $R = 0 ] || exit 1
A="$RUNNER_TEMP/dd/Build/Products/Debug-iphonesimulator/Bayn.app"; du -sh "$A"; ls "$A" "$A/PlugIns"
D=$(xcrun simctl list devices available | grep -E "iPhone 17 Pro Max|iPhone 16 Pro Max" | head -1 | grep -oE "[0-9A-F-]{36}"); xcrun simctl list devices available | grep "$D"
xcrun simctl boot "$D"; xcrun simctl bootstatus "$D" -b >/dev/null; xcrun simctl install "$D" "$A"
shot(){ xcrun simctl terminate "$D" app.bayn 2>/dev/null; xcrun simctl launch "$D" app.bayn -hash "$2" -js "$3"; sleep "$4"; xcrun simctl io "$D" screenshot "$O/$1.png"; }
shot warm home "S.set.alq=3;save();closeSheet()" 25; shot home home "" 9; shot alerts alerts "" 8; shot garden garden "" 7
xcrun simctl ui "$D" appearance light; shot day home "S.set.mode='day';save();look();go('quran')" 9
shot rep s-112 "S.set.rec='dussary';AU.play(112,1);setTimeout(()=>{AU.cmd('set');document.querySelector('[data-n=\"3\"]').click();closeSheet()},300)" 7
xcrun simctl launch "$D" com.apple.Preferences; sleep 40; xcrun simctl io "$D" screenshot "$O/away.png"
shot after s-108 "S.set.rec='sudais';AU.play(108)" 5; xcrun simctl launch "$D" com.apple.Preferences; sleep 40
K=$(xcrun simctl get_app_container "$D" app.bayn data); cp "$K/Documents/player.txt" "$O/"
C=$(xcrun simctl get_app_container "$D" app.bayn group.app.bayn); plutil -p "$C"/Library/Preferences/group.app.bayn.plist | head -c 600
xcrun simctl spawn "$D" log show --last 6m --style compact --predicate 'process == "Bayn"' 2>/dev/null | grep -iE "error|fail|fault" | grep -viE "nw_|tcp_|boringssl" | tail -40 > "$O/app.txt"
ls -la "$O"
