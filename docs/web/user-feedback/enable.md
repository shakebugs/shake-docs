---
id: enable
title: Enable
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

>The Feedback module is enabled by default.

<p class="p2 mt-40">
You're viewing the Web docs. Other platforms → &nbsp;
<a href="/docs/ios/user-feedback/enable">iOS</a>&nbsp;
<a href="/docs/android/user-feedback/enable">Android</a>&nbsp;
<a href="/docs/react/user-feedback/enable">React Native</a>&nbsp;
<a href="/docs/flutter/user-feedback/enable">Flutter</a>&nbsp;
</p>

This is how you disable it:
1. First, set the `isUserFeedbackEnabled` flag to `false`.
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
Shake.config.isUserFeedbackEnabled = false;
```

</TabItem>

<TabItem value="typescript">

```typescript title="index.ts"
// highlight-next-line
Shake.config.isUserFeedbackEnabled = false;
```

</TabItem>

</Tabs>

You can also change the flag at any time after `Shake.start`, for example to let only some of your users send feedback.

While the Feedback module is disabled:

* The **Send feedback** floating button is hidden.
* `Shake.show` doesn't open Shake.
* New [chat](/web/users/chat) messages don't open Shake.
* [Silent user feedback](/web/user-feedback/silent-user-feedback) isn't sent.
* Your users aren't asked to [describe a crash](/web/crash-reports/ask-for-description).

Crash reports and app hangs are still sent to you. To turn them off, see how to
[disable crash reporting](/web/crash-reports/enable) and [app hang detection](/web/crash-reports/app-hangs).
