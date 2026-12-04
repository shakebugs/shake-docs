---
id: anrs-and-app-hangs
title: ANRs and app hangs
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

>Shake also detects moments when your app freezes and stops responding to input. Android calls them ANRs, iOS calls them app hangs.

<p class="p2 mt-40">
You're viewing the React Native docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/app-hangs/">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/anrs/">Android</a>&nbsp;
<a href="/docs/flutter/crash-reports/anrs-and-app-hangs/">Flutter</a>&nbsp;
<a href="/docs/web/crash-reports/app-hangs/">Web</a>&nbsp;
</p>

## Introduction

A crash means your app threw an error and shut down. A freeze is different: your app stops responding for several seconds, the UI locks up, and your user either waits it out, force-quits your app, or the system kills it for them. No error is ever thrown, so without this feature none of that would reach your dashboard.

Shake watches two threads of your app:

* **JavaScript thread.** Your JavaScript code runs on a thread of its own. When it is busy for several seconds, the screen may still scroll, but taps and updates aren't handled, so your user sees a frozen app. Such a freeze is detected.
* **Main thread.** The one that draws your screen. A freeze there is detected too, for example when the Android or iOS code of your app, or of a library, does slow work on the main thread.

This module reports freezes the same way it reports [crashes](/react/crash-reports/overview): with device info, [activity history](/react/configuration-and-data/activity-history), [black box](/react/configuration-and-data/black-box), and everything else your [Configuration and data](/react/configuration-and-data/overview) settings already attach.

There's one difference worth knowing up front: since your app is frozen at the exact moment a freeze is detected, these reports never include a screenshot or a screen recording.

Detecting freezes is **enabled by default**, and it's **independent from crash reporting**. You can turn one off without the other.

## Enable

If you'd like to turn freeze detection off, set the `setAnrDetectionEnabled` flag to `false` before calling the `Shake.start` method.

<Tabs
groupId="react"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```javascript title="index.js"
// highlight-next-line
Shake.setAnrDetectionEnabled(false);
```

</TabItem>

<TabItem value="typescript">

```typescript title="index.ts"
// highlight-next-line
Shake.setAnrDetectionEnabled(false);
```

</TabItem>
</Tabs>

## Set the threshold

By default, a freeze is reported once the JavaScript thread or the main thread has been unresponsive for **5000 ms**, the same bar Android itself uses to decide an app isn't responding. You can tune this to match how strict you want detection to be. Setting it lower than **1000 ms** isn't allowed, since anything shorter would start flagging ordinary UI stutter as a freeze.

<Tabs
groupId="react"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```javascript title="index.js"
// highlight-next-line
Shake.setAnrThresholdMs(5000);
```

</TabItem>

<TabItem value="typescript">

```typescript title="index.ts"
// highlight-next-line
Shake.setAnrThresholdMs(5000);
```

</TabItem>
</Tabs>

## What happens when a freeze is detected

* **One report per freeze.** A single, ongoing freeze is only reported once, no matter how long it lasts. If your app freezes again later, that's a separate report.
* **Shake never closes your app.** Detecting a freeze doesn't terminate it. If your app recovers, it keeps running normally and the report is sent in the background.
* **Two outcomes are possible**, and your dashboard tells you which one happened:
  * The app **recovered**: the frozen thread started responding again, and the session continued.
  * The app was **terminated while frozen**: the system, or your user by force-quitting, ended the app before it recovered. This is the more severe of the two, since the session was lost. The report is sent the next time your app is opened.
* **The stack trace is the native one.** The report shows which thread was stuck, the JavaScript thread or the main thread, and where it was stuck as Android or iOS code. For the JavaScript thread that is the code of the JavaScript engine, not your JavaScript functions.
* **One freeze at a time.** When the main thread freezes, the JavaScript thread often waits for it. Then the main thread is reported, since it's the cause.

## Detect while debugging

If a native debugger is attached to your app, for example when you run it from Xcode or Android Studio, freeze detection is automatically suppressed. Pausing at a breakpoint freezes your main thread too, and Shake has no way to tell that apart from a real freeze.

The same goes for the JavaScript thread in a development build, where `__DEV__` is `true`: pausing at a breakpoint in your JavaScript code freezes it, so its freezes aren't reported there.

To test freezes while debugging, turn detection on for debuggers too. It's **disabled by default**, and once enabled, every pause at a breakpoint longer than your threshold is reported as a freeze, so enable it only while testing. Crashes are still not detected on iOS while a debugger is attached.

<Tabs
groupId="react"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```javascript title="index.js"
// highlight-next-line
Shake.setAnrDetectionWithDebuggerEnabled(true);
```

</TabItem>

<TabItem value="typescript">

```typescript title="index.ts"
// highlight-next-line
Shake.setAnrDetectionWithDebuggerEnabled(true);
```

</TabItem>
</Tabs>

## Limitations

* **JavaScript functions.** A report doesn't list your JavaScript functions, only the native code of the frozen thread. That code is about the same for every freeze of the JavaScript thread, so these freezes usually end up together in one issue on your dashboard. The [activity history](/react/configuration-and-data/activity-history) of each report shows what your user did right before the freeze.
* **Background.** Detection pauses while your app is in the background.

## Test it

Let's freeze your app on purpose to see what a report looks like on your Shake dashboard.

Freeze detection is on by default, so just add a button that keeps your JavaScript code busy for longer than your threshold. 8 seconds is a safe margin for the 5000 ms default:

<Tabs
groupId="react"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```javascript title="App.js"
// highlight-start
<Button
  title="Freeze the app"
  onPress={() => {
    const end = Date.now() + 8000;
    while (Date.now() < end) {}
  }}
/>
// highlight-end
```

</TabItem>

<TabItem value="typescript">

```typescript title="App.tsx"
// highlight-start
<Button
  title="Freeze the app"
  onPress={() => {
    const end = Date.now() + 8000;
    while (Date.now() < end) {}
  }}
/>
// highlight-end
```

</TabItem>
</Tabs>

Run a release build of your app (or [detect while debugging](#detect-while-debugging)), then tap the button and wait. Your app won't react to taps for 8 seconds before recovering.

## Visit your Shake dashboard

To see your report:
1. Visit your [Shake dashboard](https://app.shakebugs.com)
1. Switch to the **Crashes** tab in the left sidebar

If your report isn't visible instantly, wait a minute until the system processes it.
