---
id: symbolicate
title: Symbolicate
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

> Crash reports are a lot more useful when you see readable stack traces.

<p class="p2 mt-40">
You're viewing the React Native docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/symbolicate">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/deobfuscation">Android</a>&nbsp;
<a href="/docs/flutter/crash-reports/symbolicate">Flutter</a>&nbsp;
</p>

## Introduction

React Native packs your JavaScript into a single bundle and minifies it in release builds,
so the stack traces of your JavaScript errors point to positions inside that bundle.
The source map of your build maps them back to your files, lines and function names.
Upload it to Shake and your crash reports show them.

You can [upload the source map manually](#upload-manually-to-shake-dashboard) on your Shake dashboard,
or [use a command](#upload-using-the-command) that uploads the debug files of a build for you.
The command uploads these files:

* The source map of your JavaScript bundle.
* Android: the R8 mapping file, if your build creates one.
* iOS: the dSYM file of your app.

Shake matches the source map to your crash reports by the version name and build number of your app,
so upload the source map of every release you publish.
Crash reports of that version that Shake already has are symbolicated too.

## Create the source map

* Android: a release build writes the source map for you, to
  _android/app/build/generated/sourcemaps/react/release/index.android.bundle.map_
  (the folder is named after your build variant, for example _stagingRelease_).
* iOS: React Native writes the source map only if you tell it where. Open your project in Xcode, select your app target,
  open **Build Phases**, expand **Bundle React Native code and images**, and add these lines at the top of the script:

```bash title="Bundle React Native code and images"
// highlight-start
export SOURCEMAP_FILE="$SRCROOT/build/sourcemaps/main.jsbundle.map"
mkdir -p "$(dirname "$SOURCEMAP_FILE")"
// highlight-end
```

Your next release build then writes the source map to _ios/build/sourcemaps/main.jsbundle.map_.
If your Expo app uses the [Shake config plugin](#expo), it adds these lines for you.

## Upload manually to Shake dashboard

To upload your source map to the Shake dashboard:

1. Visit [Workspace administration → Apps](https://app.shakebugs.com/administration)
1. Click your app name to expand it
1. Select **Crashes** menu and click **Choose a file** button
1. Drag and drop your source map there, and enter the version name and build number of the build it belongs to

Android and iOS are separate apps in Shake. Upload the Android source map to your Android app and the iOS one to your iOS app.

## Upload using the command

Find your app's api key in [your app settings](https://app.shakebugs.com/administration/apps).
Android and iOS are separate apps in Shake, each with its own api key.

Run the command from the root of your React Native project, after the release build.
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

Build your release app, for example:

```bash title="Terminal"
// highlight-next-line
cd android && ./gradlew assembleRelease
```

Then upload:

```bash title="Terminal"
// highlight-next-line
SHAKE_API_KEY=<android-app-api-key> npx shake-upload-symbols --os android --app-id com.example.app
```

The command finds the source map the build wrote to _android/app/build/generated/sourcemaps/react_,
the R8 mapping file in _android/app/build/outputs/mapping_ if there is one, and the version of your app in the build output.
If you have built more than one variant, tell it which one: `--variant productionRelease`.

R8 is off in release builds of a new React Native project, so your Android code isn't obfuscated and there is no mapping file to upload.
If you turn it on (`enableProguardInReleaseBuilds` in your _android/app/build.gradle_), the command uploads the mapping file too.

</TabItem>

<TabItem value="iOS">

Set up the source map as described [above](#create-the-source-map).
The dSYM files and the version of your app are in the archive of your build.
Archive from the _ios_ folder and write the archive to _build_:

```bash title="Terminal"
// highlight-next-line
cd ios && xcodebuild archive -workspace MyApp.xcworkspace -scheme MyApp -configuration Release -archivePath build/MyApp.xcarchive
```

Then upload:

```bash title="Terminal"
// highlight-next-line
SHAKE_API_KEY=<ios-app-api-key> npx shake-upload-symbols --os ios --app-id com.example.app
```

The command uses the only archive in _ios/build_, the source map in _ios/build/sourcemaps_,
and uploads the dSYM of your app. If you archive somewhere else, for example with the Xcode Organizer,
pass the archive: `--archive path/to/MyApp.xcarchive`.

</TabItem>

</Tabs>

The command prints what it uploads, and ends with a success message:

```text
SHAKE_SCRIPT: uploading 2 file(s) (version 1.2.0, build 4, app com.example.app)
SHAKE_SCRIPT: debug files uploaded successfully.
```

If something goes wrong, the output starts with `SHAKE_SCRIPT` as well, and says what to fix.

:::note

It needs the api key to upload. Without a key it does nothing and finishes successfully,
so it's safe to keep it in scripts for builds where crash reporting is turned off.
Don't commit your api key. In your CI, store it as a secret and pass it as the `SHAKE_API_KEY` environment variable.

:::

### Options

| Option | Meaning |
| --- | --- |
| `--os` | `android` or `ios`. Required |
| `--app-id` | Application id (Android) or bundle identifier (iOS). Required |
| `--api-key` | The api key of your app. Default: the `SHAKE_API_KEY` environment variable |
| `--version-name`, `--version-code` | Version name and version code (Android) or build number (iOS). Default: read from the build |
| `--project-dir` | Root of your React Native project. Default: the current folder |
| `--sourcemap` | The source map of your bundle. Default: the one your build wrote |
| `--variant` | Android: the build variant, for example `stagingRelease`. Default: the only release variant you built |
| `--mapping` | Android: the R8 _mapping.txt_. Default: the one of the variant, if there is one |
| `--archive` | iOS: the _.xcarchive_ of your build. Default: the only one in _ios/build_ |
| `--dsym` | iOS: a folder with _.dSYM_ files, or one _.dSYM_. Default: the _dSYMs_ folder of the archive |
| `--all-dsyms` | iOS: upload the dSYMs of the frameworks too. Default: only the dSYM of your app |

If you have more than one variant, archive, mapping or source map to choose from, the command stops and tells you which option to pass.
Run `npx shake-upload-symbols --help` to see all options.

## Expo

Expo apps produce the same files, so you can use the command above after a local build.
For builds in the cloud, such as EAS Build, add the Shake config plugin to your app config.
It adds the upload to the native builds, so it runs where the files are created.

```json title="app.json"
// highlight-next-line
{ "expo": { "plugins": ["@shakebugs/react-native-shake"] } }
```

The plugin changes the native projects when Expo creates them (`npx expo prebuild`, which EAS Build runs for you):

* iOS: it makes your build write the source map, and uploads it with the dSYM of your app after every archive build.
* Android: it uploads the source map and the R8 mapping file after every release build.

Debug builds, and iOS builds that aren't archives, don't upload anything.

Give the build your api keys. Don't put them in your app config. For EAS Build, set them as environment variables:

```bash title="Terminal"
// highlight-start
eas env:set --name SHAKE_API_KEY_ANDROID --value <android-app-api-key> --environment production --visibility sensitive
eas env:set --name SHAKE_API_KEY_IOS --value <ios-app-api-key> --environment production --visibility sensitive
// highlight-end
```

Then use that environment in the build profile of your _eas.json_ (`"environment": "production"`).
Without a key, the build doesn't upload anything.

| Environment variable | Meaning |
| --- | --- |
| `SHAKE_API_KEY_ANDROID`, `SHAKE_API_KEY_IOS` | The api key of your app for that platform |
| `SHAKE_APP_ID_ANDROID`, `SHAKE_APP_ID_IOS` | Application id or bundle identifier. Default: `android.package` and `ios.bundleIdentifier` of your app config |

You can pass options to the plugin:

```json title="app.json"
// highlight-start
{
  "expo": {
    "plugins": [["@shakebugs/react-native-shake", { "failBuildOnError": true }]]
  }
}
// highlight-end
```

| Option | Meaning |
| --- | --- |
| `failBuildOnError` | `true` fails the build when an upload fails. Default `false`: the build goes on and prints a message |
| `uploadDebugFiles` | `false` turns the upload off. Default `true` |
| `iosSourceMapPath` | If your iOS build phase already sets `SOURCEMAP_FILE`, set this to the same path. Default: _$SRCROOT/build/sourcemaps/main.jsbundle.map_ |

## Native code

Crashes in the Android and iOS parts of your React Native app are processed like crashes of any native app.
The command above uploads the R8 mapping file and the dSYM file of your app, so you don't need to do it separately.

If you'd rather upload them yourself, or your build doesn't use the command:

* Android: [upload your mapping files](/android/crash-reports/deobfuscation).
* iOS: [upload your dSYM files](/ios/crash-reports/symbolicate).

## Over-the-air updates

If you ship JavaScript updates outside the stores, for example with EAS Update or CodePush, your updated bundle keeps the file name
of the bundle in the store version. Shake can't tell them apart yet, so reports from an updated bundle are matched
with the source map of the store version. Symbolication of crashes in updated JavaScript isn't supported yet:
they can show wrong files and lines.
