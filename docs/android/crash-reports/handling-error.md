---
id: handling-error
title: Handling error
---

import Tabs from '@theme/Tabs'; 
import TabItem from '@theme/TabItem';

>Make great use of error handling and document these errors.

<p class="p2 mt-40">
You're viewing the Android docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/handling-error">iOS</a>&nbsp;
<a href="/docs/flutter/crash-reports/handling-error">Flutter</a>&nbsp;
<a href="/docs/react/crash-reports/handling-error">React Native</a>&nbsp;
<a href="/docs/web/crash-reports/handling-error">Web</a>&nbsp;
</p>

## Introduction

Shake allows you to report those caught errors and group them together.
These non-fatal error reports will have all of the same 
contextual information as crash reports and will act as an extension to the crash reporting feature.

Non-fatal errors are sent to you silently. Shake never asks your user to describe them.
They're [limited](/android/crash-reports/overview#repeated-errors) so that an error
reported in a loop doesn't flood your dashboard.
Errors are reported only while [crash reporting is enabled](/android/crash-reports/enable).

:::note

Avoid using unique values for error *clusterID*  as that would cause a large number of reported errors to stay
unrelated and ungrouped, which would clog your Shake dashboard.

:::

<Tabs
  groupId="android"
  defaultValue="kotlin"
  values={[
    { label: 'Java', value: 'java'},
    { label: 'Kotlin', value: 'kotlin'},
  ]
}>

<TabItem value="java">

```java title="MainActivity.java"
try {
    throw new ClassNotFoundException("Handled test exception");
} catch (Exception e) {
    // highlight-next-line
    Shake.handleError(e, "cluster-id");
}
```

</TabItem><TabItem value="kotlin">

```kotlin title="MainActivity.kt"
try {
    throw ClassNotFoundException("Handled test exception")
} catch (e: Exception) {
    // highlight-next-line
    Shake.handleError(e, "cluster-id")
}
```

</TabItem></Tabs>
