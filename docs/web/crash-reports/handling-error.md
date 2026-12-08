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

## Errors caught by frameworks

Some frameworks catch the errors of your components themselves, so they never become uncaught and Shake doesn't see them.
Shake comes with a plugin for each of these frameworks that reports those errors as crashes, the same way as uncaught errors.

The plugins only report errors, they don't start Shake. [Start Shake](/web/install/npm#initialize-shake) as usual,
in code that runs only in the browser.

Shake needs the browser, so importing `@shakebugs/browser` in code that also runs on the server breaks server rendering.
The plugins load Shake only when they report an error in the browser, so you can import them anywhere.

Each plugin calls `Shake.handleError(error, { fatal: true })` from the framework's error handler.
If you'd rather write the error handler yourself, report the errors the same way.

### React

React reports render errors that no error boundary catches as uncaught, so Shake reports them automatically.
To report the errors an error boundary catches, use `ShakeErrorBoundary` as your error boundary:

```jsx title="App.jsx"
import { ShakeErrorBoundary } from '@shakebugs/browser/react';

export default function App() {
  return (
    // highlight-next-line
    <ShakeErrorBoundary fallback={<p>Something went wrong.</p>}>
      <Page />
    </ShakeErrorBoundary>
  );
}
```

An error boundary catches the errors of every component below it, so wrapping your app once covers all of them.
Errors in event handlers and asynchronous code don't reach error boundaries, they become uncaught and Shake reports them automatically.

`fallback` is shown in place of the children after an error. It can also be a function that gets the error and a `reset`
callback, which renders the children again:

```jsx
<ShakeErrorBoundary
  fallback={(error, reset) => <button onClick={reset}>Try again</button>}
  onError={(error, info) => console.log(info.componentStack)}
>
  <Page />
</ShakeErrorBoundary>
```

`onError` is called after the error is reported to Shake.

#### Every error boundary at once

From React 19, `shakeRootOptions()` reports the errors of every error boundary in your app,
those of libraries such as _react-error-boundary_ included. Pass it as the options of `createRoot`:

<Tabs
groupId="web"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```jsx title="main.jsx"
import { createRoot } from 'react-dom/client';
import { shakeRootOptions } from '@shakebugs/browser/react';

// highlight-next-line
const root = createRoot(document.getElementById('root'), shakeRootOptions());

root.render(<App />);
```

</TabItem>

<TabItem value="typescript">

```tsx title="main.tsx"
import { createRoot } from 'react-dom/client';
import { shakeRootOptions } from '@shakebugs/browser/react';

// highlight-next-line
const root = createRoot(document.getElementById('root')!, shakeRootOptions());

root.render(<App />);
```

</TabItem>

</Tabs>

Pass your other root options to `shakeRootOptions()`, for example `shakeRootOptions({ identifierPrefix: 'app' })`.
Your own `onCaughtError` is called after Shake. Without one, the error is logged to the console, as React does by default.
`hydrateRoot` takes the same options.

You can use `ShakeErrorBoundary` and `shakeRootOptions()` together: an error is reported once, even though both get it.

:::caution

Don't set `onUncaughtError` unless you also report to Shake from it. React reports uncaught errors to the browser
only when you leave it out, so setting it hides them from Shake.

:::

### Vue

Vue catches the errors thrown in your components: while rendering, in `setup()`, lifecycle hooks, watchers and event handlers,
including promises returned by async lifecycle hooks and event handlers. It passes them to `app.config.errorHandler`
and, without one, only logs them to the console. They never become uncaught, so Shake doesn't see them.

Add the `ShakeVue` plugin before you mount your app:

```javascript title="main.js"
import { createApp } from 'vue';
import Shake from '@shakebugs/browser';
import { ShakeVue } from '@shakebugs/browser/vue';
import App from './App.vue';

Shake.start('app-api-key');

const app = createApp(App);
// highlight-next-line
app.use(ShakeVue);
app.mount('#app');
```

The plugin sets `app.config.errorHandler`. An error handler you set before the plugin keeps working: it's called after Shake.
Without one, the error is logged to the console, as Vue does by default.

Errors in timers, unhandled promise rejections and other code Vue doesn't call don't reach the error handler.
They become uncaught and Shake reports them automatically.

#### Nuxt

Nuxt sets the Vue error handler itself to show its error page, so use `shakeNuxt` instead of `ShakeVue`.
Call it from the client plugin where you start Shake:

<Tabs
groupId="web"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```javascript title="app/plugins/shake.client.js"
import Shake from '@shakebugs/browser';
import { shakeNuxt } from '@shakebugs/browser/nuxt';

export default defineNuxtPlugin({
  enforce: 'pre',
  setup(nuxtApp) {
    Shake.start('app-api-key');
    // highlight-next-line
    shakeNuxt(nuxtApp);
  },
});
```

</TabItem>

<TabItem value="typescript">

```typescript title="app/plugins/shake.client.ts"
import Shake from '@shakebugs/browser';
import { shakeNuxt } from '@shakebugs/browser/nuxt';

export default defineNuxtPlugin({
  enforce: 'pre',
  setup(nuxtApp) {
    Shake.start('app-api-key');
    // highlight-next-line
    shakeNuxt(nuxtApp);
  },
});
```

</TabItem>

</Tabs>

`shakeNuxt` reports the errors of your components, the errors your plugins throw while the app starts,
and the errors you show with `showError`. Errors you raise on purpose with a 4xx status,
such as `createError({ statusCode: 404 })`, aren't reported.

The `.client` suffix keeps the plugin off the server, where Shake can't run.
`enforce: 'pre'` runs it before your other plugins, so Shake is ready when one of them throws.
With Nuxt 3, plugins go in _plugins_ instead of _app/plugins_.

### Angular

Angular catches the errors thrown in your components, templates and event handlers and passes them to its `ErrorHandler`,
which only logs them to the console. They never become uncaught, so Shake doesn't see them.

Add `provideShake()` to the providers in _app.config.ts_. It replaces Angular's `ErrorHandler` with one that reports
the error to Shake and then logs it to the console, as Angular's does:

```typescript title="app.config.ts"
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideShake } from '@shakebugs/browser/angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // highlight-next-line
    provideShake(),
  ],
};
```

If your app uses an `NgModule`, add `provideShake()` to the `providers` of your root module.

If you have your own `ErrorHandler`, pass it to `provideShake()` instead of providing it.
It's called after Shake, in place of Angular's:

```typescript
provideShake({ errorHandler: new MyErrorHandler() });
```

New Angular apps also call `provideBrowserGlobalErrorListeners()`, which sends uncaught errors and unhandled promise
rejections from the whole page to the same `ErrorHandler`. Shake still reports those automatically, and reporting them
again from the `ErrorHandler` doesn't duplicate them: the same error within a second
[is reported only once](/web/crash-reports/overview#repeated-errors).

### Svelte

Svelte reports errors that no `<svelte:boundary>` catches as uncaught, so Shake reports them automatically.
To report the errors a boundary catches, pass `shakeOnError` as its `onerror`:

```html title="App.svelte"
<script>
  import { shakeOnError } from '@shakebugs/browser/svelte';
</script>

<!-- highlight-next-line -->
<svelte:boundary onerror={shakeOnError}>
  <Page />

  {#snippet failed()}
    <p>Something went wrong.</p>
  {/snippet}
</svelte:boundary>
```

`shakeOnError` also logs the error to the console. To do more with the error, call it from your own handler:
`onerror={(error, reset) => { shakeOnError(error); … }}`.

A boundary catches the errors thrown while rendering its children and in their effects.
Errors in event handlers, timers and other asynchronous code don't reach boundaries, they become uncaught and Shake reports them automatically.

#### SvelteKit

With SvelteKit, unexpected errors thrown while loading or rendering a page go to the `handleError` hook instead.
Report them with `shakeHandleError()`, in the same file where you start Shake:

<Tabs
groupId="web"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```javascript title="src/hooks.client.js"
import Shake from '@shakebugs/browser';
import { shakeHandleError } from '@shakebugs/browser/svelte';

Shake.start('app-api-key');

// highlight-next-line
export const handleError = shakeHandleError();
```

</TabItem>

<TabItem value="typescript">

```typescript title="src/hooks.client.ts"
import Shake from '@shakebugs/browser';
import { shakeHandleError } from '@shakebugs/browser/svelte';

Shake.start('app-api-key');

// highlight-next-line
export const handleError = shakeHandleError();
```

</TabItem>

</Tabs>

_hooks.client_ runs only in the browser, so Shake can be imported there.

Errors you throw with `error()` from _@sveltejs/kit_, and errors such as a 404 for a page that doesn't exist, are expected
and aren't reported. Unexpected errors are also logged to the console, as SvelteKit does by default.

If you have your own hook, pass it to `shakeHandleError()`. It's called after Shake for every error, and what it returns is kept:

```javascript title="src/hooks.client.js"
export const handleError = shakeHandleError(({ error, status }) => {
  return { message: status === 404 ? 'Not found' : 'Something went wrong' };
});
```

From SvelteKit 3, the errors a `<svelte:boundary>` catches go to `handleError` first, and the boundary then gets a copy
without the original message. If the boundary also uses `shakeOnError`, that copy is only logged, not reported again.

### Next.js

An _error.js_ file is an error boundary: it catches the render errors of its route segment, so they never become uncaught.
Report them with `useShakeErrorReporter` from every _error.js_ and from _global-error.js_, which catches the errors of your root layout:

<Tabs
groupId="web"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```jsx title="app/error.js"
'use client';

import { useShakeErrorReporter } from '@shakebugs/browser/next';

export default function Error({ error }) {
  // highlight-next-line
  useShakeErrorReporter(error);

  return <p>Something went wrong.</p>;
}
```

</TabItem>

<TabItem value="typescript">

```tsx title="app/error.tsx"
'use client';

import { useShakeErrorReporter } from '@shakebugs/browser/next';

export default function Error({ error }: { error: Error }) {
  // highlight-next-line
  useShakeErrorReporter(error);

  return <p>Something went wrong.</p>;
}
```

</TabItem>

</Tabs>

_global-error.js_ replaces your root layout when it's shown, so it renders its own `<html>` and `<body>`:

<Tabs
groupId="web"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```jsx title="app/global-error.js"
'use client';

import { useShakeErrorReporter } from '@shakebugs/browser/next';

export default function GlobalError({ error }) {
  // highlight-next-line
  useShakeErrorReporter(error);

  return (
    <html>
      <body>
        <p>Something went wrong.</p>
      </body>
    </html>
  );
}
```

</TabItem>

<TabItem value="typescript">

```tsx title="app/global-error.tsx"
'use client';

import { useShakeErrorReporter } from '@shakebugs/browser/next';

export default function GlobalError({ error }: { error: Error }) {
  // highlight-next-line
  useShakeErrorReporter(error);

  return (
    <html>
      <body>
        <p>Something went wrong.</p>
      </body>
    </html>
  );
}
```

</TabItem>

</Tabs>

Next.js also renders these files on the server, so import only the plugin in them, not `@shakebugs/browser`.

Start Shake in _instrumentation-client.js_, at the root of your project or in _src_. From Next.js 15.3, Next.js runs this file
only in the browser, before your app starts:

```javascript title="instrumentation-client.js"
import Shake from '@shakebugs/browser';

Shake.start('app-api-key');
```

Errors in event handlers and asynchronous code don't reach _error.js_, they become uncaught and Shake reports them automatically.

Shake runs in the browser, so it doesn't see errors thrown on the server. When a Server Component fails,
_error.js_ receives a generic error in production, without the original message, so the report shows that generic message.
Its `digest` matches the error in your server logs.

With the Pages Router, wrap your app in a [`ShakeErrorBoundary`](#react) in _pages/\_app.js_.
