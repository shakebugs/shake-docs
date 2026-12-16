---
id: screen-capture
title: Screen capture
---
import useBaseUrl from '@docusaurus/useBaseUrl';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

> When Shake's interface is invoked, a screenshot is automatically attached to it. Or it can be attached manually by users.

<p class="p2 mt-40">
You're viewing the Web docs. Other platforms → &nbsp;
<a href="/docs/ios/configuration-and-data/auto-screenshot">iOS</a>&nbsp; 
<a href="/docs/android/configuration-and-data/auto-screenshot">Android</a>&nbsp;
<a href="/docs/react/configuration-and-data/auto-screenshot">React Native</a>&nbsp;
<a href="/docs/flutter/configuration-and-data/auto-screenshot">Flutter</a>&nbsp;
</p>

## Automatic screenshot

When Shake is invoked, it automatically captures screen of the app and adds screenshot to the user ticket.

Users can manually remove automatically taken screenshot before sending a ticket.

When Shake [asks your user to describe a crash](/web/crash-reports/ask-for-description), it also takes a screenshot of the page at the moment of the crash
and attaches it to the crash report. Crash reports sent without that dialog don't include a screenshot.

You can disable automatic screenshot on feedback, crash reports or both using the following snippet:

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
Shake.report.feedbackScreenshotIncluded = false;
// highlight-next-line
Shake.report.crashScreenshotIncluded = false;
```

</TabItem>

<TabItem value="typescript">

```typescript title="index.ts"
// highlight-next-line
Shake.report.feedbackScreenshotIncluded = false;
// highlight-next-line
Shake.report.crashScreenshotIncluded = false;
```

</TabItem>
</Tabs>

Both are enabled by default.

:::note

`Shake.report.screenshotIncluded` from earlier versions still works, but it's deprecated.
Setting it turns off both the feedback and the crash screenshot, the way it always did.

:::

## Manual screenshot

Shake allows its users to attach additional screenshots using in-built screen capture tool.
Screenshots are a useful way to enrich and describe your feedback and bug reports.

Screenshot can be attached by user by pressing **Grab screenshot** button in the **Attachments** section.

## Privacy

Shake captures just element of the host app - screen elements from other apps or user desktop won't be visible.

Also, user has an in-built option to draw on the screenshots and mask sensitive data if he wants.

