---
id: anrs-and-app-hangs
title: ANRs and app hangs
---

>Shake also detects moments when your app freezes and stops responding to input. Android calls them ANRs, iOS calls them app hangs.

<p class="p2 mt-40">
You're viewing the Flutter docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/app-hangs/">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/anrs/">Android</a>&nbsp;
<a href="/docs/react/crash-reports/anrs-and-app-hangs/">React Native</a>&nbsp;
<a href="/docs/web/crash-reports/app-hangs/">Web</a>&nbsp;
</p>

## Introduction

A crash means your app threw an error and shut down. A freeze is different: your app's main thread stops responding for several seconds, the UI locks up, and your user either waits it out, force-quits your app, or the system kills it for them. No error is ever thrown, so without this feature none of that would reach your dashboard.

Shake watches the main thread of your app, the one that draws your screen and handles taps:

* **Dart code.** Since Flutter 3.29, your Dart code runs on the main thread on Android and iOS, so a freeze in your Dart code is detected.
* **Native code.** A freeze in the Android or iOS code of your app, or of a plugin, is detected with any Flutter version.

This module reports freezes the same way it reports [crashes](/flutter/crash-reports/overview): with device info, [activity history](/flutter/configuration-and-data/activity-history), [black box](/flutter/configuration-and-data/black-box), and everything else your [Configuration and data](/flutter/configuration-and-data/overview) settings already attach.

There's one difference worth knowing up front: since the main thread is frozen at the exact moment a freeze is detected, these reports never include a screenshot or a screen recording.

Detecting freezes is **enabled by default**, and it's **independent from crash reporting**. You can turn one off without the other.

## Enable

If you'd like to turn freeze detection off, set the `setAnrDetectionEnabled` flag to `false` before calling the `Shake.start` method.

```dart title="main.dart"
// highlight-next-line
Shake.setAnrDetectionEnabled(false);
```

## Set the threshold

By default, a freeze is reported once your app's main thread has been unresponsive for **5000 ms**, the same bar Android itself uses to decide an app isn't responding. You can tune this to match how strict you want detection to be. Setting it lower than **1000 ms** isn't allowed, since anything shorter would start flagging ordinary UI stutter as a freeze.

```dart title="main.dart"
// highlight-next-line
Shake.setAnrThresholdMs(5000);
```

## What happens when a freeze is detected

* **One report per freeze.** A single, ongoing freeze is only reported once, no matter how long it lasts. If your app freezes again later, that's a separate report.
* **Shake never closes your app.** Detecting a freeze doesn't terminate it. If your app recovers, it keeps running normally and the report is sent in the background.
* **Two outcomes are possible**, and your dashboard tells you which one happened:
  * The app **recovered**: the main thread started responding again, and the session continued.
  * The app was **terminated while frozen**: the system, or your user by force-quitting, ended the app before it recovered. This is the more severe of the two, since the session was lost. The report is sent the next time your app is opened.
* **The stack trace depends on the platform.** On iOS it shows your Dart functions, with file and line, where your app was stuck. Upload the [debug files](/flutter/crash-reports/debug-files) of each build so they can be read. On Android it shows where the main thread was stuck as Android code only, without your Dart functions.

## Detect while debugging

If a native debugger is attached to your app, freeze detection is automatically suppressed. Pausing at a breakpoint freezes your main thread too, and Shake has no way to tell that apart from a real freeze.

This matters most on a physical iPhone: a debug build there always runs with a debugger attached, so it never reports freezes. Test with a profile or release build started from the home screen, or turn detection on for attached debuggers too. It's **disabled by default**, and once enabled, every pause at a breakpoint longer than your threshold is reported as a freeze, so enable it only while testing. Crashes are still not detected on iOS while a debugger is attached.

```dart title="main.dart"
// highlight-next-line
Shake.setAnrDetectionWithDebuggerEnabled(true);
```

## Limitations

* **Flutter older than 3.29.** Your Dart code runs on a thread of its own, not on the main thread, so a freeze in your Dart code isn't detected. Freezes in native code still are.
* **Dart functions on Android.** A report from Android doesn't list your Dart functions, only the Android code of the main thread. That code is about the same for every freeze in your Dart code, so on Android these freezes usually end up together in one issue on your dashboard. The [activity history](/flutter/configuration-and-data/activity-history) of each report shows what your user did right before the freeze.
* **Background.** Detection pauses while your app is in the background.

## Test it

Let's freeze your app on purpose to see what a report looks like on your Shake dashboard.

Freeze detection is on by default, so just add a button that keeps your Dart code busy for longer than your threshold. 8 seconds is a safe margin for the 5000 ms default:

```dart title="main_screen.dart"
// highlight-start
ElevatedButton(
  onPressed: () {
    final stopwatch = Stopwatch()..start();
    while (stopwatch.elapsed < const Duration(seconds: 8)) {}
  },
  child: const Text('Freeze the app'),
),
// highlight-end
```

Run your app **without** a debugger attached (or [detect while debugging](#detect-while-debugging)), then tap the button and wait. Your screen will freeze for 8 seconds before recovering.

This needs Flutter 3.29 or newer. With an older version, freeze the main thread from the native code of your app instead.

## Visit your Shake dashboard

To see your report:
1. Visit your [Shake dashboard](https://app.shakebugs.com)
1. Switch to the **Crashes** tab in the left sidebar

If your report isn't visible instantly, wait a minute until the system processes it.
