param([string]$PlatformJar, [string]$BuildTools, [string]$KeyStore)
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $true
$root = Split-Path $PSScriptRoot
$out = Join-Path $root 'out'
$work = Join-Path $env:TEMP ("cornerquest-build-"+[guid]::NewGuid().ToString())
foreach ($dir in @($out, "$work/classes", "$work/res/drawable", "$work/dex")) {
    New-Item -ItemType Directory -Force $dir | Out-Null
}
$win = Join-Path $root 'apps/windows'
Push-Location -LiteralPath $win
try { & "$env:WINDIR/Microsoft.NET/Framework64/v4.0.30319/csc.exe" /nologo /target:winexe /win32icon:quest.ico /out:..\..\out\CornerQuest-Windows.exe CornerQuest.cs }
finally { Pop-Location }
$android = Join-Path $work 'android'
Copy-Item (Join-Path $root 'apps/android') $android -Recurse
$env:Path = "$env:JAVA_HOME/bin;$env:Path"
Copy-Item "$root/docs/icon-192.png" "$work/res/drawable/quest.png"
& "$BuildTools/aapt2.exe" compile --dir "$work/res" -o "$work/resources.zip"
& "$BuildTools/aapt2.exe" link -o "$work/game.apk" -I $PlatformJar --manifest "$android/AndroidManifest.xml" "$work/resources.zip"
& javac -encoding UTF-8 --release 8 -classpath $PlatformJar -d "$work/classes" "$android/QuestActivity.java"
& jar cf "$work/classes.jar" -C "$work/classes" .
& "$BuildTools/d8.bat" --min-api 26 --lib $PlatformJar --output "$work/dex" "$work/classes.jar"
& jar uf "$work/game.apk" -C "$work/dex" classes.dex
& "$BuildTools/zipalign.exe" -f 4 "$work/game.apk" "$work/aligned.apk"
& "$BuildTools/apksigner.bat" sign --ks $KeyStore --ks-pass env:CQ_SIGN_PASSWORD --ks-key-alias cornerquest --out "$work/CornerQuest-Android.apk" "$work/aligned.apk"
& "$BuildTools/apksigner.bat" verify --verbose "$work/CornerQuest-Android.apk"
Copy-Item "$work/CornerQuest-Android.apk" "$out/CornerQuest-Android.apk" -Force
Copy-Item "$root/apps/ios/CornerQuest.mobileconfig" "$out/CornerQuest-iOS.mobileconfig" -Force
