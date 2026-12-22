---
id: test-it-out
title: Test it
---

>Let's crash your app to see what the crash report looks like on your Shake dashboard.

<p class="p2 mt-40">
You're viewing the Web docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/test-it-out">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/test-it-out">Android</a>&nbsp;
<a href="/docs/flutter/crash-reports/test-it-out">Flutter</a>&nbsp;
<a href="/docs/react/crash-reports/test-it-out">React Native</a>&nbsp;
</p>


## Crash your app

[Enable crash reporting](/web/crash-reports/enable.md) and add this button to one of your pages.
It will throw an error when you click it:

```html title="index.html"
<!-- highlight-next-line -->
<button onclick="throw new Error('Test crash')">Crash me</button>
```

Click the button. Your app keeps running, and Shake reports the error right away. If you have enabled
[asking for a description](/web/crash-reports/ask-for-description), describe the crash and click *Submit*.

## Visit your Shake dashboard

To see your crash report:
1. Visit your [Shake dashboard](https://app.shakebugs.com)
1. Switch to the **Crashes** tab in the left sidebar

If your crash report is not visible instantly, wait a minute until the system processes it.
