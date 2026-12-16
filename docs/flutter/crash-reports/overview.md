---
id: overview
title: Overview
---
import useBaseUrl from '@docusaurus/useBaseUrl';

>The Crashes module tracks crashes and uncaught errors in your app. They are then intelligently grouped on your Shake dashboard,
offering loads of contextual data to help you fix them fast.

<p class="p2 mt-40">
You're viewing the Flutter docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/overview">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/overview">Android</a>&nbsp;
<a href="/docs/react/crash-reports/overview">React Native</a>&nbsp;
<a href="/docs/web/crash-reports/overview">Web</a>&nbsp;
</p>

## Introduction

Flutter apps can fail in two places, and Shake tracks both:

* **Dart code.** An uncaught error in your Dart code doesn't close your app, so Shake reports it right away.
* **Native code.** A crash in the Android or iOS part of your app closes it. Shake reports it when your user opens the app again.

When this module is [enabled](/flutter/crash-reports/enable), you have two options for every uncaught error:
* Send yourself the crash report instantly and silently.
* [Ask your user for an additional description](/flutter/crash-reports/ask-for-description).

<table class="media-container">
<img
  alt="Crash report options"
  width="520"
  src={useBaseUrl('screens/crash-report-options@2x.png')}
/>
</table>

## What Shake reports

Shake reports uncaught errors in your Dart code and crashes in the native code of your app.
Errors in isolates you start yourself aren't reported automatically,
see [how to report them](/flutter/crash-reports/handling-error#errors-in-isolates).

## Repeated errors

Your app keeps running after an error in your Dart code, so the same error can happen again and again,
on every frame for example. To keep one bug from flooding your dashboard, Shake limits these reports:

* **The same error within a second is reported once.** An error of the same type, with the same message,
thrown from the same place within a second of its previous occurrence isn't reported again.
An error that keeps repeating faster than that is reported only once.
* **At most 10 errors are reported each time your app runs.** Errors skipped as repeats don't count.

Errors you report with [`Shake.handleError`](/flutter/crash-reports/handling-error) are limited the same way,
and count toward the same 10. A crash in native code closes your app, so it happens at most once per run and isn't limited.

## Shared configuration

Just like the [Feedback](/flutter/user-feedback/overview.md) module, the Crashes module pulls your
[Configuration and data](/flutter/configuration-and-data/overview.md) settings.

This means that crash reports also come to you with an [auto screenshot](/flutter/configuration-and-data/auto-screenshot.md),
an [auto screen recording](/flutter/configuration-and-data/auto-screen-recording.md)
of what happened before the crash, an [activity history](/flutter/configuration-and-data/activity-history.md) and other useful data.
You can leave the screenshot and the screen recording out of crash reports, see [below](#screenshot-and-screen-recording).

## Screenshot and screen recording

Crash reports include a screenshot of your app at the moment of the crash. They can also include
a screen recording of the 15 seconds before it. Both fatal and non-fatal crash reports include them, Dart errors included.

To leave out the screenshot and attach the screen recording:

```dart title="main.dart"
// highlight-next-line
Shake.setCrashScreenshotIncluded(false);
// highlight-next-line
Shake.setCrashVideoIncluded(true);
```

These settings apply to crash reports only. Feedback has its own
[screenshot](/flutter/configuration-and-data/auto-screenshot.md) and
[screen recording](/flutter/configuration-and-data/auto-screen-recording.md) settings.

* The screenshot is included by default. The screen recording isn't, because the system asks the user
for permission to record the screen. See [Auto screen recording](/flutter/configuration-and-data/auto-screen-recording.md).
* The setting in place at the moment of the crash applies, also for a crash report that is sent the next time your app starts.
* [App hang reports](/flutter/crash-reports/app-hangs) never include a screenshot or a screen recording, so these settings don't affect them.

<p class="p2 mt-80 mb-10">⚡️ Shake is improved every week.
Stumbled upon a <a href="https://feedback.shakebugs.com/bugs">bug</a>?
Want a <a href="https://feedback.shakebugs.com/feature-requests">new feature</a> to be added?
Create new tickets and upvote existing ones on the Public feedback board.</p>
<p></p>
