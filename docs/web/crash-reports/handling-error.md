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
Report them from your framework's error handler with `fatal: true`, and they are reported the same way as uncaught errors.

### React

React reports render errors that no error boundary catches as uncaught, so Shake reports them automatically.
Report the errors your error boundaries catch:

<Tabs
groupId="web"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```jsx title="ErrorBoundary.jsx"
class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    // highlight-next-line
    Shake.handleError(error, { fatal: true });
  }

  render() {
    if (this.state.hasError) return <p>Something went wrong.</p>;
    return this.props.children;
  }
}
```

</TabItem>

<TabItem value="typescript">

```tsx title="ErrorBoundary.tsx"
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    // highlight-next-line
    Shake.handleError(error, { fatal: true });
  }

  render() {
    if (this.state.hasError) return <p>Something went wrong.</p>;
    return this.props.children;
  }
}
```

</TabItem>

</Tabs>

An error boundary catches the errors of every component below it, so wrapping your app once covers all of them.
Errors in event handlers and asynchronous code don't reach error boundaries, they become uncaught and Shake reports them automatically.

### Vue

<Tabs
groupId="web"
defaultValue="javascript"
values={[
{ label: 'Javascript', value: 'javascript'},
{ label: 'Typescript', value: 'typescript'},
]
}>

<TabItem value="javascript">

```javascript title="main.js"
app.config.errorHandler = (error) => {
  // highlight-next-line
  Shake.handleError(error, { fatal: true });
  console.error(error);
};
```

</TabItem>

<TabItem value="typescript">

```typescript title="main.ts"
app.config.errorHandler = (error) => {
  // highlight-next-line
  Shake.handleError(error, { fatal: true });
  console.error(error);
};
```

</TabItem>

</Tabs>

### Angular

```typescript title="shake-error-handler.ts"
@Injectable()
export class ShakeErrorHandler implements ErrorHandler {
  handleError(error: unknown) {
    // highlight-next-line
    Shake.handleError(error, { fatal: true });
    console.error(error);
  }
}

// Add to your providers: { provide: ErrorHandler, useClass: ShakeErrorHandler }
```
