---
id: symbolicate
title: Symbolicate
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

> Crash reports are a lot more useful when you see readable stack traces.

<p class="p2 mt-40">
You're viewing the Flutter docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/symbolicate">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/deobfuscation">Android</a>&nbsp;
<a href="/docs/react/crash-reports/symbolicate">React Native</a>&nbsp;
</p>

## Introduction

Stack traces of your Dart code are readable out of the box in debug builds, and in release builds that you build the usual way.

If you build your release app with `--split-debug-info` or `--obfuscate`, Flutter removes the names from your app
and a stack trace becomes a list of addresses. To read it, upload the debug files of that build to Shake.
You can [upload the Dart symbols manually](#upload-manually-to-shake-dashboard) on your Shake dashboard,
or [use a command](#upload-using-the-command) that uploads everything the build produced:

* The Dart symbols written by `--split-debug-info`.
* Android: the R8 mapping file, if your build creates one.
* iOS: the dSYM file of your app.

Shake matches the files to your crash reports by the version name and build number of your app,
so upload the files of every release you publish.

## Build your app

Build your release app and tell Flutter where to write the Dart symbols:

```bash title="Terminal"
// highlight-next-line
flutter build apk --release --split-debug-info=build/symbols
```

For an app bundle use `flutter build appbundle`, for iOS use `flutter build ipa`.
Add `--obfuscate` if you want your Dart names obfuscated too.

Keep the symbols folder of every release you ship. You need the files of the exact build you published,
and a new build can produce different ones.

## Upload manually to Shake dashboard

The Dart symbols are the files in the folder you passed to `--split-debug-info`. They are named after the platform and the
architecture, for example _app.android-arm64.symbols_ or _app.ios-arm64.symbols_. If your build wrote more than one for the platform, zip them together.

To upload them to the Shake dashboard:

1. Visit [Workspace administration → Apps](https://app.shakebugs.com/administration)
1. Click your app name to expand it
1. Select **Crashes** menu and click **Choose a file** button
1. Drag and drop your _.symbols_ file or the zip there, and enter the version name and build number of the build

Your version name and build number are in `version` in your _pubspec.yaml_: `1.2.0+4` is version name `1.2.0` and build number `4`.

Android and iOS are separate apps in Shake. Upload the Android symbols to your Android app and the iOS ones to your iOS app.
The mapping and dSYM files are uploaded the same way, see [Native code](#native-code).

## Upload using the command

Find your app's api key in [your app settings](https://app.shakebugs.com/administration/apps).
Android and iOS are separate apps in Shake, each with its own api key.

Run the command from the root of your Flutter project, after the build.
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
// highlight-next-line
SHAKE_API_KEY=<android-app-api-key> dart run shake_flutter:upload_symbols --os android --app-id com.example.app
```

</TabItem>

<TabItem value="iOS">

```bash title="Terminal"
// highlight-next-line
SHAKE_API_KEY=<ios-app-api-key> dart run shake_flutter:upload_symbols --os ios --app-id com.example.app
```

</TabItem>

</Tabs>

The command prints what it uploads, and ends with a success message:

```text
SHAKE_SCRIPT: uploading 3 file(s) (version 1.2.0, build 4, app com.example.app)
SHAKE_SCRIPT: debug files uploaded successfully.
```

If something goes wrong, the output starts with `SHAKE_SCRIPT` as well, and says what to fix.

:::note

The command reads the version of your app from `version` in your _pubspec.yaml_ (`1.2.0+4` is version name `1.2.0`
and build number `4`), the same values Flutter puts into your build.

It needs the api key to upload. Without a key it does nothing and finishes successfully,
so it's safe to keep it in scripts for builds where crash reporting is turned off.
Don't commit your api key. In your CI, store it as a secret and pass it as the `SHAKE_API_KEY` environment variable.

:::

### Options

The command finds the files in the places Flutter writes them. If you build somewhere else, or have more than one candidate,
pass the file or folder yourself.

| Option | Meaning |
| --- | --- |
| `--os` | `android` or `ios`. Required |
| `--app-id` | Application id (Android) or bundle identifier (iOS). Required |
| `--api-key` | The api key of your app. Default: the `SHAKE_API_KEY` environment variable |
| `--symbols-dir` | The folder you passed to `--split-debug-info`. Default: `build/symbols` |
| `--mapping` | Android: the R8 _mapping.txt_. Default: the only one in _build/app/outputs/mapping_ |
| `--dsym` | iOS: a folder with _.dSYM_ files, or one _.dSYM_. Default: the _dSYMs_ folder of the only archive in _build/ios/archive_ |
| `--all-dsyms` | iOS: upload the dSYMs of the frameworks too. Default: only the dSYM of your app |
| `--version-name`, `--version-code` | Version name and build number. Default: from your _pubspec.yaml_ |
| `--pubspec` | Path to your _pubspec.yaml_. Default: `pubspec.yaml` |

Run `dart run shake_flutter:upload_symbols --help` to see all options.

## Native code

Crashes in the Android and iOS parts of your Flutter app are processed like crashes of any native app.
The command above uploads the R8 mapping file and the dSYM file of your app, so you don't need to do it separately.

If you'd rather upload them yourself, or your build doesn't use the command:

* Android: [upload your mapping files](/android/crash-reports/deobfuscation).
* iOS: [upload your dSYM files](/ios/crash-reports/symbolicate).

## Code push

If you ship Dart updates outside the stores, for example with Shorebird, an update keeps the version name and build number
of the release it patches. Symbolication of crashes in updated code isn't supported yet, so don't rely on the stack traces of those crashes.
Crashes in the code of the release itself are symbolicated as usual.
