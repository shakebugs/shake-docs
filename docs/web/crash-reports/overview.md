---
id: overview
title: Overview
---
import useBaseUrl from '@docusaurus/useBaseUrl';

>The Crashes module tracks crashes and uncaught errors in your app. They are then intelligently grouped on your Shake dashboard,
offering loads of contextual data to help you fix them fast.

<p class="p2 mt-40">
You're viewing the Web docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/overview">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/overview">Android</a>&nbsp;
<a href="/docs/flutter/crash-reports/overview">Flutter</a>&nbsp;
<a href="/docs/react/crash-reports/overview">React Native</a>&nbsp;
</p>

## Introduction

An uncaught error doesn't close your web app, the page keeps running. Shake reports it right away.

When this module is [enabled](/web/crash-reports/enable), you have two options for every uncaught error:
* Send yourself the crash report instantly and silently.
* [Ask your user for an additional description](/web/crash-reports/ask-for-description).

<table class="media-container">
<img
  alt="Crash report options"
  width="520"
  src={useBaseUrl('screens/crash-report-options-web@2x.png')}
/>
</table>

## What Shake reports

Shake reports uncaught errors and unhandled promise rejections in your JavaScript code.
Errors your framework catches, for example in a React error boundary, aren't reported automatically,
see [how to report them](/web/crash-reports/handling-error#errors-caught-by-frameworks).
Errors in scripts from other domains that don't allow it aren't reported, see [how to enable them](/web/crash-reports/enable).

## Repeated errors

Your page keeps running after an error, so the same error can happen again and again,
on every animation frame for example. To keep one bug from flooding your dashboard, Shake limits these reports:

* **The same error within a second is reported once.** An error of the same type, with the same message,
thrown from the same place within a second of its previous occurrence isn't reported again.
An error that keeps repeating faster than that is reported only once.
* **At most 10 errors are reported each time your page loads.** Errors skipped as repeats don't count.

Errors you report with [`Shake.handleError`](/web/crash-reports/handling-error) are limited the same way,
and count toward the same 10.

## Shared configuration

Just like the [Feedback](/web/user-feedback/overview.md) module, the Crashes module pulls your
[Configuration and data](/web/configuration-and-data/overview.md) settings.

This means that crash reports also come to you with a [session replay](/web/configuration-and-data/session-replay.md)
of what happened before the crash, an [activity history](/web/configuration-and-data/activity-history.md) and other useful data.

<p class="p2 mt-80 mb-10">⚡️ Shake is improved every week.
Stumbled upon a <a href="https://feedback.shakebugs.com/bugs">bug</a>?
Want a <a href="https://feedback.shakebugs.com/feature-requests">new feature</a> to be added?
Create new tickets and upvote existing ones on the Public feedback board.</p>
<p></p>
