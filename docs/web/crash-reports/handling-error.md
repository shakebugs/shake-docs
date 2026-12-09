---
id: handling-error
title: Handling error
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

>Make great use of error handling and document these errors.

<p class="p2 mt-40">
You're viewing the Web docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/handling-error">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/handling-error">Android</a>&nbsp;
<a href="/docs/flutter/crash-reports/handling-error">Flutter</a>&nbsp;
<a href="/docs/react/crash-reports/handling-error">React Native</a>&nbsp;
</p>

## Introduction

Shake allows you to report those caught errors and group them together.
These non-fatal error reports will have all of the same
contextual information as crash reports and will act as an extension to the crash reporting feature.

Non-fatal errors are sent to you silently. Shake never asks your user to describe them.
They're [limited](/web/crash-reports/overview#repeated-errors) so that an error
reported in a loop doesn't flood your dashboard.
Errors are reported only while [crash reporting is enabled](/web/crash-reports/enable).

:::note

Avoid using unique values for error *clusterId*  as that would cause a large number of reported errors to stay
unrelated and ungrouped, which would clog your Shake dashboard.

:::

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
try {
  JSON.parse(response);
} catch (error) {
  // highlight-next-line
  Shake.handleError(error, { clusterId: 'cluster-id' });
}
```

</TabItem>

<TabItem value="typescript">

```typescript title="index.ts"
try {
  JSON.parse(response);
} catch (error) {
  // highlight-next-line
  Shake.handleError(error, { clusterId: 'cluster-id' });
}
```

</TabItem>

</Tabs>

Errors your framework catches, for example in a React error boundary, are reported with the
[framework plugins](/web/crash-reports/framework-errors).
