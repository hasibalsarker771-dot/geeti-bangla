#!/bin/bash
mkdir -p shots; s(){ adb exec-out screencap -p > shots/$1.png; }
adb install -r geeti.apk; adb logcat -c
adb shell am start -W -n app.geeti.bangla/.MainActivity; sleep 25; s 1-home
IME=app.geeti.bangla/.GeetiKeyboardService
adb shell ime enable $IME; adb shell ime set $IME; adb shell settings get secure default_input_method > shots/log.txt
adb shell am start -a android.intent.action.INSERT -t vnd.android.cursor.dir/contact; sleep 10; s 2-field
adb shell uiautomator dump /sdcard/u.xml >/dev/null; B=$(adb shell cat /sdcard/u.xml | grep -oE 'class="android.widget.EditText"[^>]*bounds="[^"]*"' | head -1 | grep -oE '\[[0-9]+,[0-9]+\]\[[0-9]+,[0-9]+\]' | tr '][,' '   '); set -- $B
[ -n "$1" ] && adb shell input tap $((($1+$3)/2)) $((($2+$4)/2)); sleep 8; s 3-keyboard
# tap a, m, i and space on the keys, using the known layout
read W H < <(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1 | tr x ' '); D=$(adb shell wm density | grep -oE '[0-9]+' | tail -1)
adb shell dumpsys window InputMethod | grep -iE "frame|touchable" | head -8 >> shots/log.txt
adb shell dumpsys input_method | grep -E "mInputShown|mCurMethodId" >> shots/log.txt
echo "$W $H $D" >> shots/log.txt
NAV=$(( 24*D/160 )); TOP=$(( H-NAV-290*D/160 )); k(){ adb shell input tap $(( $1*W/393 )) $(( TOP+$2*D/160 )); sleep 0.6; }
k 25 137; k 322 195; k 295 78; sleep 1; s 4-typing; k 200 255; sleep 1; s 5-typed
adb logcat -d | grep -E "FATAL|AndroidRuntime|chromium.*(ERROR|Uncaught)|Console" | head -40 >> shots/log.txt; exit 0
