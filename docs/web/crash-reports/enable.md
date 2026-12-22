---
id: enable
title: Enable
---
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

>The Crash reports module is enabled by default.

<p class="p2 mt-40">
You're viewing the Web docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/enable">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/enable">Android</a>&nbsp;
<a href="/docs/flutter/crash-reports/enable">Flutter</a>&nbsp;
<a href="/docs/react/crash-reports/enable">React Native</a>&nbsp;
</p>

If you'd like to turn it off, set the `isCrashReportingEnabled` flag to `false` before calling the `Shake.start` method.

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
Shake.config.isCrashReportingEnabled = false;
```

</TabItem>

<TabItem value="typescript">

```typescript title="index.ts"
// highlight-next-line
Shake.config.isCrashReportingEnabled = false;
```

</TabItem>

</Tabs>

:::note

Shake starts reporting errors when you call `Shake.start`. Call it as early as you can, errors thrown before it aren't reported.

If your app loads scripts from another domain, a CDN for example, the browser hides their errors and Shake can't report them.
Load these scripts with the `crossorigin` attribute, and serve them with the `Access-Control-Allow-Origin` header:

```html title="index.html"
<script src="https://cdn.example.com/app.js" crossorigin="anonymous"></script>
```

:::

Next:

* If your app uses React, Next.js, Vue, Nuxt, Svelte, SvelteKit or Angular, add the plugin that
  [reports the errors your framework catches](/web/crash-reports/framework-errors).
* Upload the [debug files](/web/crash-reports/debug-files) of your release builds.
* [Test crash reporting](/web/crash-reports/test-it-out) in your app.
