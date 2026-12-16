---
id: auto-screenshot
title: Auto screenshot
---
import useBaseUrl from '@docusaurus/useBaseUrl';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

> When Shake's New ticket screen is invoked or your app crashes, a screenshot is automatically attached to the ticket or the crash report.

<p class="p2 mt-40">
You're viewing the React Native docs. Other platforms → &nbsp;
<a href="/docs/ios/configuration-and-data/auto-screenshot">iOS</a>&nbsp; 
<a href="/docs/android/configuration-and-data/auto-screenshot">Android</a>&nbsp;
<a href="/docs/flutter/configuration-and-data/auto-screenshot">Flutter</a>&nbsp;
</p>


<table class="media-container media-container-highlighted mt-50 mb-40">
<img
  alt="Auto screenshot"
  width="380"
  src={useBaseUrl('img/phone-auto-screenshot@2x.png')}
/>
</table>

## Disable

Imagine a case where you leave the auto screenshot enabled and you set up Shake in a way that your users report all their issues and suggestions
only by visiting **My account → Help** in your app. Since Shake would always be invoked from that same place, every ticket your users send you
would always have the identical screenshot attached. That would be both confusing and useless.

<table class="media-container mt-40 mb-40">
<img
  alt="Open Shake Home screen"
  width="520"
  src={useBaseUrl('screens/open-shake-home-screen@2x.png')}
/>
</table>

Disable auto screenshot on feedback, crash reports or both using the following snippet:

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
Shake.setFeedbackScreenshotIncluded(false);
// highlight-next-line
Shake.setCrashScreenshotIncluded(false);
```

</TabItem>

<TabItem value="typescript">

```typescript title="index.ts"
// highlight-next-line
Shake.setFeedbackScreenshotIncluded(false);
// highlight-next-line
Shake.setCrashScreenshotIncluded(false);
```

</TabItem>
</Tabs>

* `setFeedbackScreenshotIncluded` controls the screenshot attached to the feedback your users send.
* `setCrashScreenshotIncluded` controls the screenshot of your app at the moment of a crash, on fatal and non-fatal crash reports, JavaScript crashes included.
* Both are enabled by default.
* For a crash, the setting in place at the moment of the crash applies, also for a crash report that is sent the next time your app starts.
* [App hang reports](/react/crash-reports/app-hangs) never include a screenshot.

:::note

`setScreenshotIncluded` from earlier versions still works the same way, but it's deprecated.

:::

## Privacy
Visit [Protect sensitive data](/react/configuration-and-data/manage-sensitive-data/#views) to learn
how to easily mark any view as private so it's automatically deleted from the auto screenshot.
