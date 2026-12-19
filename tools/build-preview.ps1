param([Parameter(Mandatory)] [string] $Sdk, [Parameter(Mandatory)] [string] $Jdk)
$ErrorActionPreference = "Stop"
$PSNativeCommandUseErrorActionPreference = $true
if (!$env:BC_KEYSTORE_PASSWORD) { throw "Set BC_KEYSTORE_PASSWORD to the signing keystore password before running this script." }
$workspace = Split-Path $PSScriptRoot
$buildTools = Join-Path $Sdk "build-tools/32.0.0"
$platform = Join-Path $Sdk "platforms/android-32/android.jar"
$stage = New-Item -ItemType Directory (Join-Path ([IO.Path]::GetTempPath()) ("big-championship-" + [guid]::NewGuid()))
Copy-Item "$workspace/android/app/src/main/res" "$stage/res" -Recurse
Copy-Item "$workspace/web" "$stage/assets" -Recurse
Copy-Item "$workspace/android/app/src/main/java/studio/kinoduel/game/MainActivity.java" $stage
$manifest = (Get-Content "$workspace/android/app/src/main/AndroidManifest.xml" -Raw).Replace('<manifest ', '<manifest package="studio.kinoduel.game.preview" android:versionCode="11" android:versionName="0.4.3" ').Replace(' android:enableOnBackInvokedCallback="false"','').Replace('android:name=".MainActivity"','android:name="studio.kinoduel.game.MainActivity"')
Set-Content "$stage/AndroidManifest.xml" -Encoding utf8 $manifest
Push-Location $stage
try {
    & "$buildTools/aapt2.exe" compile --dir res -o res.zip
    & "$buildTools/aapt2.exe" link -I $platform --manifest AndroidManifest.xml --min-sdk-version 26 --target-sdk-version 32 -o unsigned.apk res.zip
    New-Item -ItemType Directory classes | Out-Null
    & "$Jdk/bin/javac.exe" --release 8 -classpath $platform -d classes MainActivity.java
    & "$Jdk/bin/jar.exe" cf classes.jar -C classes .
    & "$Jdk/bin/java.exe" -cp "$buildTools/lib/d8.jar" com.android.tools.r8.D8 --min-api 26 --lib $platform --output . classes.jar
    # jar uses forward slashes on Windows. Store media for seekable playback.
    & "$Jdk/bin/jar.exe" u0f unsigned.apk classes.dex assets
    $entries = [Collections.Generic.HashSet[string]]::new([StringComparer]::Ordinal)
    & "$Jdk/bin/jar.exe" tf unsigned.apk | ForEach-Object { [void]$entries.Add($_) }
    foreach ($file in Get-ChildItem assets -Recurse -File) {
        $entry = [IO.Path]::GetRelativePath($stage.FullName, $file.FullName).Replace('\','/')
        if (!$entries.Contains($entry)) { throw "Missing Android asset: $entry" }
    }
    & "$buildTools/zipalign.exe" -f 4 unsigned.apk aligned.apk
    $key = Join-Path ([IO.Path]::GetTempPath()) 'bigchampionship-preview-debug.jks'
    if (!(Test-Path $key)) {
        & "$Jdk/bin/keytool.exe" -genkeypair -keystore $key -storepass:env BC_KEYSTORE_PASSWORD -keypass:env BC_KEYSTORE_PASSWORD -alias preview -keyalg RSA -validity 3650 -dname 'CN=Local Preview'
    }
    & "$Jdk/bin/java.exe" -jar "$buildTools/lib/apksigner.jar" sign --ks $key --ks-pass env:BC_KEYSTORE_PASSWORD --out preview.apk aligned.apk
    & "$Jdk/bin/java.exe" -jar "$buildTools/lib/apksigner.jar" verify --verbose preview.apk
    New-Item -Force -ItemType Directory "$workspace/Play" | Out-Null
    Copy-Item preview.apk "$workspace/Play/BIG CHAMPIONSHIP-preview.apk" -Force
} finally { Pop-Location }

