---
id: debug-files
title: Debug files
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

> Crash reports are a lot more useful when you see readable stack traces.

<p class="p2 mt-40">
You're viewing the Flutter docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/symbolicate">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/deobfuscation">Android</a>&nbsp;
<a href="/docs/react/crash-reports/debug-files">React Native</a>&nbsp;
<a href="/docs/web/crash-reports/debug-files">Web</a>&nbsp;
</p>

## Introduction

A build can minify or obfuscate your code so function names and positions gets masked in your crash reports.
The debug files of that build map them back.

Upload the debug files of that build to Shake, in one of the [ways described below](#upload-the-debug-files), and your crash reports show readable stack traces.

The Android and iOS parts of your app have debug files of their own: the **R8 mapping file** and the **dSYM file**.
Upload them together with the dart **symbol files**, and crashes in your native code are readable too.

Shake matches the files to your crash reports by the version name and build number of your app,
so upload the files of every release you publish.
Crash reports of that version that Shake already has are symbolicated too.

## Create the debug files

There are different debug files that can be generated during the build. By default, debug files are generated only in release mode.

These are the debug files that you upload to Shake:

* The symbol files of your Dart code.
* Android: the R8 mapping file.
* iOS: the dSYM file of your app.

<Tabs
groupId="OS"
defaultValue="Android"
values={[
{ label: 'Android', value: 'Android'},
{ label: 'iOS', value: 'iOS'},
]
}>

<TabItem value="Android">

```bash title="Terminal"
// highlight-next-line
flutter build appbundle --release --split-debug-info=build/symbols
```

The Dart symbols are written to _build/symbols_.

If **minifyEnabled** is _true_ in your app's build.gradle, the build also writes the mapping file of your app to _build/app/outputs/mapping/release/mapping.txt_.

</TabItem>

<TabItem value="iOS">

```bash title="Terminal"
// highlight-next-line
flutter build ipa --release --split-debug-info=build/symbols
```

The Dart symbols are written to _build/symbols_.

If **Debug Information Format** is _DWARF with dSYM File_ in Xcode build settings, the build also writes the dSYM file of your app to _build/ios/archive/Runner.xcarchive/dSYMs_.

</TabItem>

</Tabs>

Keep the debug files of every release you ship. You need the files of the exact build you published,
and a new build can produce different ones.

## Upload the debug files

You can upload the debug files in several ways. Use the one that fits how you build:

* [Manually on the dashboard](#manually-on-the-dashboard): you upload debug files yourself on the dashboard.
* [During the build](#during-the-build-recommended) (recommended): your builds upload the debug files themselves, whenever they create them.
* [With the command](#with-the-command): you upload files from a terminal or a CI step, for example to repeat an upload that failed.

### Manually on the dashboard

To upload your symbol, dSYM and mapping files to the Shake dashboard:

First find your debug files and zip them together:

* The Dart symbols: the _build/symbols_ folder of your project, written by `--split-debug-info=build/symbols`.
* Android: the R8 mapping file, _build/app/outputs/mapping/release/mapping.txt_, if your build creates one.
* iOS: the dSYM file of your app, in the _dSYMs_ folder of the archive: _build/ios/archive/Runner.xcarchive/dSYMs_.

1. Visit [Workspace administration → Apps](https://app.shakebugs.com/administration)
1. Click your app name to expand it
1. Select **Crashes** menu and click **Choose a file** button
1. Drag and drop your zip file there, and enter the version name and build number of the build

Android and iOS are separate apps in Shake. Upload the Android symbols to your Android app and the iOS ones to your iOS app.

### During the build (recommended)

Add the upload to your builds. After a build finishes, it uploads the debug files that build created, with the application id
and the version of that build, so it also works with flavors.
A run is a build too, so it uploads the files it creates. Hot reload doesn't build, so it uploads nothing.

<Tabs
groupId="OS"
defaultValue="Android"
values={[
{ label: 'Android', value: 'Android'},
{ label: 'iOS', value: 'iOS'},
]
}>

<TabItem value="Android">

Add this line at the end of your _android/app/build.gradle_:

```groovy title="android/app/build.gradle"
// highlight-next-line
apply from: "${project(':shake_flutter').projectDir}/upload-debug-files.gradle"
```

If your file is _build.gradle.kts_, use `apply(from = "${project(":shake_flutter").projectDir}/upload-debug-files.gradle")`.

The script uploads the files created during build process, as the last step of the process.

Set the api key of your Android app in the `SHAKE_API_KEY_ANDROID` environment variable of the build, for example when you build from the terminal:

```bash title="Terminal"
// highlight-next-line
SHAKE_API_KEY_ANDROID=<android-app-api-key> flutter build appbundle --release --split-debug-info=build/symbols
```

</TabItem>

<TabItem value="iOS">

In Xcode, select your app target, open **Build Phases** and add a **New Run Script Phase** as the last phase.
Paste this script:

```bash title="Run Script"
// highlight-next-line
/bin/sh "$SRCROOT/.symlinks/plugins/shake_flutter/ios/upload-debug-files.sh"
```

The script uploads the files created during build process, as the last step of the process.

Set the api key of your iOS app in the `SHAKE_API_KEY_IOS` environment variable of the build, for example when you build from the terminal:

```bash title="Terminal"
// highlight-next-line
SHAKE_API_KEY_IOS=<ios-app-api-key> flutter build ipa --release --split-debug-info=build/symbols
```

</TabItem>

</Tabs>

:::note

Don't commit your api key to git. Pass it as an environment variable of the build, as in the examples above, and in your CI store it as a secret.

:::

Without the api key the build uploads nothing. If an upload fails, the build prints a message starting with `SHAKE_SCRIPT` and goes on.
Set `SHAKE_FAIL_BUILD_ON_ERROR=1` if you want it to fail the build instead.

| Environment variable | Meaning |
| --- | --- |
| `SHAKE_API_KEY_ANDROID`, `SHAKE_API_KEY_IOS` | The api key of your app for that platform. `SHAKE_API_KEY` works for both |
| `SHAKE_APP_ID_ANDROID`, `SHAKE_APP_ID_IOS` | Application id or bundle identifier. Default: the one of the build |
| `SHAKE_SYMBOLS_DIR` | The folder you passed to `--split-debug-info`. Default: `build/symbols` |
| `SHAKE_FAIL_BUILD_ON_ERROR` | `1` fails the build when an upload fails |

### With the command

Use the command when you want to upload files yourself, for example to repeat an upload that failed or to upload the files
of an earlier build. It uploads the files you give it. It doesn't look for anything in your project, so you pass the files,
the application id and the version of that build.

Find your app's api key in [your app settings](https://app.shakebugs.com/administration/apps).
Android and iOS are separate apps in Shake, each with its own api key.
`--app-id` is the application id of your Android app, or the bundle identifier of your iOS app,
the one your app is registered with in Shake.

<Tabs
groupId="OS"
defaultValue="Android"
values={[
{ label: 'Android', value: 'Android'},
{ label: 'iOS', value: 'iOS'},
]
}>

<TabItem value="Android">

```bash title="Terminal"
// highlight-start
SHAKE_API_KEY=<android-app-api-key> dart run shake_flutter:upload_symbols --os android --app-id com.example.app --version-name 1.2.0 --version-code 4 --symbols-dir build/symbols --mapping build/app/outputs/mapping/release/mapping.txt
// highlight-end
```
</TabItem>

<TabItem value="iOS">

```bash title="Terminal"
// highlight-start
SHAKE_API_KEY=<ios-app-api-key> dart run shake_flutter:upload_symbols --os ios --app-id com.example.app --version-name 1.2.0 --version-code 4 --symbols-dir build/symbols --dsym build/ios/archive/Runner.xcarchive/dSYMs/Runner.app.dSYM
// highlight-end
```

</TabItem>

</Tabs>

The command prints what it uploads, and ends with a success message:

```text
SHAKE_SCRIPT: uploading 3 file(s) (version 1.2.0, build 4, app com.example.app)
SHAKE_SCRIPT: debug files uploaded successfully.
```

If something goes wrong, the output starts with `SHAKE_SCRIPT` as well, and says what to fix.

**Options**

| Option | Meaning |
| --- | --- |
| `--os` | `android` or `ios`. Required |
| `--app-id` | Application id (Android) or bundle identifier (iOS). Required |
| `--version-name`, `--version-code` | Version name and build number of the build. Required |
| `--api-key` | The api key of your app. Default: the `SHAKE_API_KEY` environment variable |
| `--symbols-dir` | The folder you passed to `--split-debug-info`. The Dart symbols of the platform in it are uploaded |
| `--mapping` | Android: the R8 _mapping.txt_ |
| `--dsym` | iOS: a _.dSYM_, or a folder with _.dSYM_ files. Every dSYM in the folder is uploaded |

Pass at least one file. Run `dart run shake_flutter:upload_symbols --help` to see all options.

## Native code

Crashes in the Android and iOS parts of your Flutter app are processed like crashes of any native app.
The upload above also sends the R8 mapping file and the dSYM file of your app if your app generates them, so you don't need to do it separately.

## Over-the-air updates

If you ship Dart updates outside the stores, for example with Shorebird, an update keeps the version name and build number
of the release it patches. Symbolication of crashes in updated code isn't supported yet, so don't rely on the stack traces of those crashes.
Crashes in the code of the release itself are symbolicated as usual.
