---
id: overview
title: Overview
---
import useBaseUrl from '@docusaurus/useBaseUrl';

>The Crashes module tracks crashes and uncaught exceptions in your app. They are then intelligently grouped on your Shake dashboard,
offering loads of contextual data to help you fix them fast.

<p class="p2 mt-40">
You're viewing the iOS docs. Other platforms → &nbsp;
<a href="/docs/android/crash-reports/overview">Android</a>&nbsp;
<a href="/docs/flutter/crash-reports/overview">Flutter</a>&nbsp;
<a href="/docs/react/crash-reports/overview">React Native</a>&nbsp;
<a href="/docs/web/crash-reports/overview">Web</a>&nbsp;
</p>


## Introduction

When this module is [enabled](/ios/crash-reports/enable) and your user opens your app after the crash, you have two options:
* Send yourself the crash report instantly and silently.
* [Ask them for an additional description](/ios/crash-reports/ask-for-description).

<table class="media-container">
<img
  alt="Crash report options"
  width="520"
  src={useBaseUrl('screens/crash-report-options@2x.png')}
/>
</table>

## What Shake reports

Shake reports the crashes of your app: uncaught Objective-C and C++ exceptions, and crashes caused by signals
and Mach exceptions, a bad memory access for example.
Errors you handle yourself aren't reported automatically,
see [how to report them](/ios/crash-reports/handling-error).

## Repeated errors

A crash closes your app, so the same crash is reported at most once each time your app runs.

Errors you report with [`Shake.handleError`](/ios/crash-reports/handling-error) don't close your app,
so the same error can be reported again and again, in a loop for example. To keep one bug from flooding your dashboard,
Shake limits these reports:

* **The same error within a second is reported once.** An error with the same domain, code and description, reported from the same place in your code
within a second of its previous occurrence isn't reported again.
An error that keeps repeating faster than that is reported only once.
* **At most 10 errors are reported each time your app runs.** Errors skipped as repeats don't count.

## Shared configuration

Just like the [Feedback](/ios/user-feedback/overview.md) module, the Crashes module pulls your
[Configuration and data](/ios/configuration-and-data/overview.md) settings.

This means that crash reports also come to you with an [auto screenshot](/ios/configuration-and-data/auto-screenshot.md),
an [auto screen recording](/ios/configuration-and-data/auto-screen-recording.md)
of what happened before the crash, an [activity history](/ios/configuration-and-data/activity-history.md) and other useful data.
You can leave the screenshot and the screen recording out of crash reports, see [below](#screenshot-and-screen-recording).

## Screenshot and screen recording

Crash reports include a screenshot of your app at the moment of the crash. They can also include
a screen recording of the 15 seconds before it. Both fatal and non-fatal crash reports include them.

To leave out the screenshot and attach the screen recording:

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs
  groupId="ios"
  defaultValue="swift"
  values={[
    { label: 'Objective-C', value: 'objectivec'},
    { label: 'Swift', value: 'swift'},
  ]
}>

<TabItem value="objectivec">

```objectivec title="AppDelegate.m"
// highlight-next-line
SHKShake.configuration.isCrashScreenshotIncluded = false;
// highlight-next-line
SHKShake.configuration.isCrashVideoIncluded = true;
```

</TabItem>

<TabItem value="swift">

```swift title="AppDelegate.swift"
// highlight-next-line
Shake.configuration.isCrashScreenshotIncluded = false
// highlight-next-line
Shake.configuration.isCrashVideoIncluded = true
```

</TabItem>

</Tabs>

These settings apply to crash reports only. Feedback has its own
[screenshot](/ios/configuration-and-data/auto-screenshot.md) and
[screen recording](/ios/configuration-and-data/auto-screen-recording.md) settings.

* The screenshot is included by default. The screen recording isn't, because the system asks the user
for permission to record the screen. See [Auto screen recording](/ios/configuration-and-data/auto-screen-recording.md).
* The setting in place at the moment of the crash applies, also for a crash report that is sent the next time your app starts.
* [App hang reports](/ios/crash-reports/app-hangs) never include a screenshot or a screen recording, so these settings don't affect them.
* The screenshot is taken while the crash is being recorded, so now and then a crash report may come without one.

<p class="p2 mt-80 mb-10">⚡️ Shake is improved every week.
Stumbled upon a <a href="https://feedback.shakebugs.com/bugs">bug</a>?
Want a <a href="https://feedback.shakebugs.com/feature-requests">new feature</a> to be added?
Create new tickets and upvote existing ones on the Public feedback board.</p>
<p></p>
