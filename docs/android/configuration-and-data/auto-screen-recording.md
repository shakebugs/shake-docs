---
id: auto-screen-recording
title: Auto screen recording
---
import useBaseUrl from '@docusaurus/useBaseUrl';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

>You can rely on your testers to record a video of their screen and attach it to their feedback and crash reports.
Or, you can use auto screen recording to always record their screen and automatically attach that video to the ticket.

<p class="p2 mt-40">
    You're viewing the Android docs. Other platforms →&nbsp;
    <a href="/docs/ios/configuration-and-data/auto-screen-recording">iOS</a>&nbsp;
    <a href="/docs/react/configuration-and-data/auto-screen-recording">React Native</a>&nbsp;
    <a href="/docs/flutter/configuration-and-data/auto-screen-recording">Flutter</a>&nbsp;
</p>

:::note
Turn off this feature in production!
:::

## Enable
Auto screen recording is disabled by default. To enable it:
1. Call `Shake.getReportConfiguration().setAutoVideoRecording(true)`.
1. Then, start Shake with `Shake.start()`.

<Tabs
  groupId="android"
  defaultValue="kotlin"
  values={[
    { label: 'Java', value: 'java'},
    { label: 'Kotlin', value: 'kotlin'},
  ]
}>

<TabItem value="java">

```java title="App.java"
// highlight-next-line
Shake.getReportConfiguration().setAutoVideoRecording(true);
```

</TabItem>

<TabItem value="kotlin">

```kotlin title="App.kt"
// highlight-next-line
Shake.getReportConfiguration().isAutoVideoRecording = true
```

</TabItem>
</Tabs>

<table class="media-container media-container-highlighted mt-40 mb-40">
<img
  alt="Auto screen recording"
  width="380"
  src={useBaseUrl('img/phone-auto-screenrecording@2x.png')}
/>
</table>

Duration of the auto-attached screen recording is 15 seconds.

## Feedback and crash reports

The screen recording is attached to both feedback and [crash reports](/android/crash-reports/overview#screenshot-and-screen-recording).
To keep it for crash reports only, leave it out of feedback:

<Tabs
  groupId="android"
  defaultValue="kotlin"
  values={[
    { label: 'Java', value: 'java'},
    { label: 'Kotlin', value: 'kotlin'},
  ]
}>

<TabItem value="java">

```java title="App.java"
// highlight-next-line
Shake.getReportConfiguration().setFeedbackVideoIncluded(false);
```

</TabItem>

<TabItem value="kotlin">

```kotlin title="App.kt"
// highlight-next-line
Shake.getReportConfiguration().isFeedbackVideoIncluded = false
```

</TabItem>
</Tabs>

The recording keeps running for crash reports. Both settings are enabled by default.

## Privacy

With this feature turned on, a system dialog will ask your testers if they want to allow your app
to start capturing everything that's displayed on their screen.

Screen recording is automatically paused when your app goes to background so no third-party data is ever recorded.

Visit [Protect sensitive data](/android/configuration-and-data/manage-sensitive-data/#auto-screen-recording) to learn
how to hide sensitive data from the auto screen recording.
