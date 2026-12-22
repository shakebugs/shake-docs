---
id: overview
title: Overview
---
import useBaseUrl from '@docusaurus/useBaseUrl';

>The Crashes module tracks crashes and uncaught exceptions in your app. They are then intelligently grouped on your Shake dashboard,
offering loads of contextual data to help you fix them fast.

<p class="p2 mt-40">
You're viewing the Android docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/overview">iOS</a>&nbsp;
<a href="/docs/flutter/crash-reports/overview">Flutter</a>&nbsp;
<a href="/docs/react/crash-reports/overview">React Native</a>&nbsp;
<a href="/docs/web/crash-reports/overview">Web</a>&nbsp;
</p>

## Introduction

When this module is [enabled](/android/crash-reports/enable) and your user opens your app after the crash, you have two options:
* Send yourself the crash report instantly and silently.
* [Ask them for an additional description](/android/crash-reports/ask-for-description).

<table class="media-container">
<img
  alt="Crash report options"
  width="520"
  src={useBaseUrl('screens/crash-report-options@2x.png')}
/>
</table>

## What Shake reports

Shake reports uncaught exceptions in the Java and Kotlin code of your app.
Crashes in native C or C++ code (NDK) aren't reported.
Exceptions you catch yourself aren't reported automatically,
see [how to report them](/android/crash-reports/handling-error).

## Repeated errors

A crash closes your app, so the same crash is reported at most once each time your app runs.

Errors you report with [`Shake.handleError`](/android/crash-reports/handling-error) don't close your app,
so the same error can be reported again and again, in a loop for example. To keep one bug from flooding your dashboard,
Shake limits these reports:

* **The same error within a second is reported once.** An exception of the same type, with the same message, thrown from the same place
within a second of its previous occurrence isn't reported again.
An error that keeps repeating faster than that is reported only once.
* **At most 10 errors are reported each time your app runs.** Errors skipped as repeats don't count.

## Shared configuration

Just like the [Feedback](android/user-feedback/overview.md) module, the Crashes module pulls your
[Configuration and data](/android/configuration-and-data/overview.md) settings.

This means that crash reports also come to you with an [auto screenshot](/android/configuration-and-data/auto-screenshot.md),
an [auto screen recording](/android/configuration-and-data/auto-screen-recording.md)
of what happened before the crash, an [activity history](/android/configuration-and-data/activity-history.md) and other useful data.

<p class="p2 mt-80 mb-10">⚡️ Shake is improved every week.
Stumbled upon a <a href="https://feedback.shakebugs.com/bugs">bug</a>?
Want a <a href="https://feedback.shakebugs.com/feature-requests">new feature</a> to be added?
Create new tickets and upvote existing ones on the Public feedback board.</p>
<p></p>
