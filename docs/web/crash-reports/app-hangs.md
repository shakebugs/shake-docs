---
id: app-hangs
title: App hangs
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

>Shake also detects app hangs — moments when your page's main thread freezes and stops responding to input.

<p class="p2 mt-40">
You're viewing the Web docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/app-hangs/">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/anrs/">Android</a>&nbsp;
<a href="/docs/react/crash-reports/anrs-and-app-hangs/">React Native</a>&nbsp;
<a href="/docs/flutter/crash-reports/anrs-and-app-hangs/">Flutter</a>&nbsp;
</p>

## Introduction

A crash means your app threw an error. A hang is different: your page's main thread stops responding for several seconds, the page locks up, and your user either waits it out or closes the tab. No error is ever thrown, so without this feature none of that would reach your dashboard — a frozen page simply disappeared without a trace.

Shake detects hangs in **Chrome, Edge and other Chromium browsers**, on desktop and Android. These browsers measure how long your page wasn't able to respond, and tell Shake. Firefox and Safari don't, so hangs there aren't reported.

This module reports hangs the same way it reports [crashes](/web/crash-reports/overview): with device info, [activity history](/web/configuration-and-data/activity-history), a [session replay](/web/configuration-and-data/session-replay), and everything else your [Configuration and data](/web/configuration-and-data/overview) settings already attach.

There's one difference worth knowing up front: these reports never include a screenshot or a screen recording — there's no way to capture either while the page isn't responding.

Detecting app hangs is **enabled by default**, and it's **independent from crash reporting** — you can turn one off without the other.

## Enable

If you'd like to turn hang detection off, set the `isAnrDetectionEnabled` flag to `false` before calling the `Shake.start` method.

<Tabs
groupId="web"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```javascript title="index.js"
// highlight-next-line
Shake.config.isAnrDetectionEnabled = false;
```

</TabItem>

<TabItem value="typescript">

```typescript title="index.ts"
// highlight-next-line
Shake.config.isAnrDetectionEnabled = false;
```

</TabItem>

</Tabs>

## Set the threshold

By default, a hang is reported once your page's main thread has been unresponsive for **5000 ms**. You can tune this to match how strict you want detection to be. Setting it lower than **1000 ms** isn't allowed, since anything shorter would start flagging ordinary UI stutter as a hang.

<Tabs
groupId="web"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```javascript title="index.js"
// highlight-next-line
Shake.config.anrThreshold = 5000;
```

</TabItem>

<TabItem value="typescript">

```typescript title="index.ts"
// highlight-next-line
Shake.config.anrThreshold = 5000;
```

</TabItem>

</Tabs>

## What happens when a hang is detected

* **One report per hang.** A single, ongoing freeze is only reported once, no matter how long it lasts. If your page freezes again later, that's a separate report.
* **Shake never closes your page.** A hang is reported once your page recovers — it keeps running normally and the report is simply sent in the background.
* **What started the hang.** Each report shows the event listener or timer that started it, for example a click, and the script it belongs to. If you use a framework like React, that's usually the framework's own event handling, and the [activity history](/web/configuration-and-data/activity-history) and [session replay](/web/configuration-and-data/session-replay) show what your user did right before.

:::note

The time a native `alert`, `confirm`, `prompt` or print dialog is open isn't counted as a hang, and neither is the time your page is hidden.

A page your user closes while it's still frozen isn't reported, because the browser only measures a hang once it has ended.

Pausing at a breakpoint in your browser's developer tools freezes your page too, and Shake has no way to tell that apart from a real hang — so test this feature without breakpoints.

:::

## Test it

Let's freeze your page on purpose to see what an app hang report looks like on your Shake dashboard.

Hang detection is on by default, so just add a button that blocks the main thread for longer than your threshold — 8 seconds is a safe margin for the 5000 ms default:

```html title="index.html"
<!-- highlight-next-line -->
<button onclick="const end = Date.now() + 8000; while (Date.now() < end) {}">Freeze</button>
```

Open your page in Chrome or Edge, click the button and wait — your page will freeze for 8 seconds before recovering.

## Visit your Shake dashboard

To see your report:
1. Visit your [Shake dashboard](https://app.shakebugs.com)
1. Switch to the **Crashes** tab in the left sidebar

If your report isn't visible instantly, wait a minute until the system processes it.
