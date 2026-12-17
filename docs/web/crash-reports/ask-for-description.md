---
id: ask-for-description
title: Ask for a description
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import useBaseUrl from '@docusaurus/useBaseUrl';

>You decide whether or not you want Shake to ask your user to describe the crash.

<p class="p2 mt-40">
You're viewing the Web docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/ask-for-description">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/ask-for-description">Android</a>&nbsp;
<a href="/docs/flutter/crash-reports/ask-for-description">Flutter</a>&nbsp;
<a href="/docs/react/crash-reports/ask-for-description">React Native</a>&nbsp;
</p>


## Introduction

This option is disabled by default. If you keep it this way, the crash report will be sent to you instantly and silently.

## Enable

If you enable it, a dialog will be shown to your user, giving them an opportunity to describe what they were doing before the crash,
potentially providing you with additional helpful information.

<table class="media-container media-container-highlighted mt-40 mb-40 pb-80">
<img
  alt="Ask for description dialog"
  width="524"
  src={useBaseUrl('img/ask-for-description-web@2x.png')}
/>
</table>

To enable it:
1. First, set the `isAskForCrashDescription` flag to `true`.
1. Then, call the `Shake.start` method.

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
Shake.config.isAskForCrashDescription = true;
```

</TabItem>

<TabItem value="typescript">

```typescript title="index.ts"
// highlight-next-line
Shake.config.isAskForCrashDescription = true;
```

</TabItem>

</Tabs>

## When the dialog is shown

Your app keeps running after the crash, so the dialog is shown right away.

Non-fatal errors you report with `Shake.handleError` never show the dialog.

The dialog is never shown while [user feedback is disabled](/web/user-feedback/enable).

## What happens next

If the user decides they don't want to add their own description (they click outside the dialog or press Escape) → the crash report will be sent to you silently anyway.

If the user decides they do want to add their own description (they click the confirmation button) but then closes the New ticket screen without submitting → the crash report will be sent to you silently anyway, without their description.

If the user closes the page while the dialog or the New ticket screen is open → the crash report won't be sent.
