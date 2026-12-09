---
id: debug-files
title: Debug files
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

> Crash reports are a lot more useful when you see readable stack traces.

<p class="p2 mt-40">
You're viewing the Web docs. Other platforms → &nbsp;
<a href="/docs/ios/crash-reports/symbolicate">iOS</a>&nbsp;
<a href="/docs/android/crash-reports/deobfuscation">Android</a>&nbsp;
<a href="/docs/flutter/crash-reports/debug-files">Flutter</a>&nbsp;
<a href="/docs/react/crash-reports/debug-files">React Native</a>&nbsp;
</p>

A production build minifies your code, so the stack traces of your crash reports show short names and positions in one long line.
The **source maps** of that build map them back to your original code. Upload them to Shake, and your crash reports show readable stack traces.
Shake calls them the debug files of your app.

Shake picks the source map of each line of a stack trace by the file name of the script and the app version you pass to
[`Shake.start`](/web/install/npm#setting-your-app-version). So upload the source maps of every release you publish, with the version of that release.

## Upload source maps with every build

The `@shakebugs/source-maps` package uploads the source maps of each production build to Shake.
Set it up once, and every build uploads its own source maps.

### 1. Install the package

```bash title="Terminal"
// highlight-next-line
npm install --save-dev @shakebugs/source-maps
```

### 2. Add it to your build

Pick your build tool or framework. A React, Vue or Svelte app uses the tab of the tool that builds it:
**Vite** if your _package.json_ has `vite` in its dependencies, **webpack** if it has `webpack`.
A Create React App app can't take the plugin; see [Other build tools](#other-build-tools).

<Tabs
groupId="framework"
defaultValue="vite"
values={[
{ label: 'Vite (React, Vue, Svelte)', value: 'vite'},
{ label: 'webpack', value: 'webpack'},
{ label: 'SvelteKit', value: 'sveltekit'},
{ label: 'Nuxt', value: 'nuxt'},
{ label: 'Angular', value: 'angular'},
{ label: 'Next.js', value: 'nextjs'},
]
}>

<TabItem value="vite">

For React, Vue, Svelte and other apps built with Vite. Add the plugin to _vite.config.js_, with the version of this build:

```javascript title="vite.config.js"
import { defineConfig } from 'vite';
// highlight-next-line
import shakeSourceMaps from '@shakebugs/source-maps/vite';

export default defineConfig({
    // highlight-next-line
    plugins: [shakeSourceMaps({ appVersion: '1.2.0' })],
});
```

The plugin turns on hidden source maps itself: they are written next to your scripts, but your scripts don't reference them,
so browsers never load them.

</TabItem>

<TabItem value="webpack">

For React, Vue and other apps built with webpack. Add the plugin to _webpack.config.js_, with the version of this build:

```javascript title="webpack.config.js"
// highlight-next-line
const { shakeSourceMaps } = require('@shakebugs/source-maps/webpack');

module.exports = {
    mode: 'production',
    // highlight-next-line
    plugins: [shakeSourceMaps({ appVersion: '1.2.0' })],
};
```

The plugin turns on hidden source maps itself: they are written next to your scripts, but your scripts don't reference them,
so browsers never load them.

</TabItem>

<TabItem value="sveltekit">

Add the plugin next to `sveltekit()` in _vite.config.ts_, with the version of this build:

```javascript title="vite.config.ts"
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
// highlight-next-line
import shakeSourceMaps from '@shakebugs/source-maps/vite';

export default defineConfig({
    // highlight-next-line
    plugins: [sveltekit(), shakeSourceMaps({ appVersion: '1.2.0' })],
});
```

The plugin turns on hidden source maps itself, and uploads the source maps of the scripts that run in the browser.
Your server code doesn't run in the browser, so its source maps aren't uploaded.

</TabItem>

<TabItem value="nuxt">

Nuxt turns off the source maps of production builds, so turn on hidden client source maps, and add the plugin to `vite.plugins`,
with the version of this build:

```javascript title="nuxt.config.ts"
// highlight-next-line
import shakeSourceMaps from '@shakebugs/source-maps/vite';

export default defineNuxtConfig({
    // highlight-start
    sourcemap: { client: 'hidden' },
    vite: { plugins: [shakeSourceMaps({ appVersion: '1.2.0' })] },
    // highlight-end
});
```

Hidden source maps are written next to your scripts, but your scripts don't reference them, so browsers never load them.
Without `sourcemap: { client: 'hidden' }` the build writes no source maps, and the plugin prints a message that says so.

</TabItem>

<TabItem value="angular">

Angular doesn't take build plugins, so the package's `shake-source-maps` command uploads the source maps after the build.

Turn on hidden source maps in the production configuration of _angular.json_. They are written next to your scripts,
but your scripts don't reference them, so browsers never load them.

```json title="angular.json"
"configurations": {
  "production": {
    // highlight-next-line
    "sourceMap": { "scripts": true, "styles": false, "hidden": true }
  }
}
```

Then add a `postbuild` script to _package.json_, with the version of this build. npm runs it after every `npm run build`:

```json title="package.json"
"scripts": {
  "build": "ng build",
  // highlight-next-line
  "postbuild": "shake-source-maps upload dist/<project-name>/browser --app-version 1.2.0 --delete-after-upload"
}
```

`--delete-after-upload` deletes the source maps after the upload, so you don't deploy them.

</TabItem>

<TabItem value="nextjs">

Next.js doesn't take the plugin, so the package's `shake-source-maps` command uploads the source maps after the build.

Turn on browser source maps in _next.config.js_:

```javascript title="next.config.js"
module.exports = {
    // highlight-next-line
    productionBrowserSourceMaps: true,
};
```

Then build with webpack, and add a `postbuild` script to _package.json_, with the version of this build. npm runs it after every `npm run build`:

```json title="package.json"
"scripts": {
  // highlight-start
  "build": "next build --webpack",
  "postbuild": "shake-source-maps upload .next/static --app-version 1.2.0 --delete-after-upload"
  // highlight-end
}
```

Next.js has no hidden source maps: your scripts reference their source maps, so browsers can load them.
`--delete-after-upload` deletes them after the upload, so you don't deploy them.

:::note

Builds with Turbopack, the default of `next build` since Next.js 16, aren't supported yet. Turbopack names a source map differently from its script,
so Shake can't match the two. Build with `next build --webpack` until then.

:::

</TabItem>

</Tabs>

### 3. Start Shake with the same version

Pass the version you gave the upload to `Shake.start`:

```javascript title="index.js"
// highlight-next-line
Shake.start('app-api-key', '1.2.0');
```

When you release a new version, change it in both places.

### 4. Build with your api key

Set the api key of your app in the `SHAKE_API_KEY` environment variable of the build:

```bash title="Terminal"
// highlight-next-line
SHAKE_API_KEY=<app-api-key> npm run build
```

Find the api key in [your app settings](https://app.shakebugs.com/administration/apps).
Without it, the build uploads nothing and says so, which is fine for local builds.

:::note

Don't commit your api key to git. Pass it as an environment variable of the build, as in the example above, and in your CI store it as a secret.
You can create a separate api key for uploads in [your app settings](https://app.shakebugs.com/administration/apps),
so the key in your pages never uploads anything, and you can revoke the upload key without changing your app.

:::

### Check that it worked

The build prints what it uploads, and ends with a success message:

```text
SHAKE_SCRIPT: uploading 3 source map(s) in 1 request(s) (version 1.2.0)
SHAKE_SCRIPT: source maps uploaded successfully, 3 stored.
```

The uploaded files are listed in the **Crashes** menu of your app in [Workspace administration → Apps](https://app.shakebugs.com/administration),
with their version.

If something goes wrong, the build prints a message starting with `SHAKE_SCRIPT` that says what to fix.
With the plugin, the build goes on; set `failBuildOnError: true` to fail it instead.
With the command in `postbuild`, `npm run build` fails.

## Other build tools

With other build tools, turn on source maps yourself and upload them with the command after the build.

Use the **hidden** setting where your tool has one: the source maps are written next to your scripts,
but your scripts don't reference them, so browsers never load them.

| Build tool | Setting |
| --- | --- |
| Rollup | `output: { sourcemap: 'hidden' }` |
| esbuild | `sourcemap: 'external'` |
| Create React App | on by default (`GENERATE_SOURCEMAP`) |

Then upload the source maps of the output folder of your build, for example in a `postbuild` script or a CI step:

```bash title="Terminal"
// highlight-next-line
SHAKE_API_KEY=<app-api-key> npx @shakebugs/source-maps upload dist --app-version 1.2.0 --delete-after-upload
```

The command uploads every source map in the folder you give it, so empty the folder before each build.
You can also use it to repeat an upload that failed, or to upload the source maps of an earlier build that you kept.

## Upload on the dashboard

You can also upload source maps yourself, without the package:

1. Find the source maps in the output folder of your build and zip them together. You can also zip the whole output folder:
   Shake takes only the source maps of your scripts from it.
1. Visit [Workspace administration → Apps](https://app.shakebugs.com/administration)
1. Click your app name to expand it
1. Select **Crashes** menu and click **Choose a file** button
1. Drag and drop your zip file there, and enter the version of the build, the one you pass to `Shake.start`

## Reference

### Plugin options

The options of the Vite and webpack plugins:

| Option | Meaning |
| --- | --- |
| `appVersion` | The version you pass to `Shake.start` in this build. Required |
| `apiKey` | The api key of your app. Default: the `SHAKE_API_KEY` environment variable |
| `deleteAfterUpload` | `true` deletes the source maps of this build after the upload, so you don't deploy them. Default `false` |
| `failBuildOnError` | `true` fails the build when an upload fails. Default `false`: the build goes on and prints a message |
| `origin` | If your app has verified domains, one of them, for example `https://app.example.com`. Default: the `SHAKE_ORIGIN` environment variable |
| `enabled` | `false` turns the upload off, for example for local builds. Default `true` |

What the plugin uploads:

* Only the source maps this build created. Source maps left in the output folder by earlier builds aren't uploaded again.
* Only after production builds. The Vite dev server, server-side (SSR) builds, webpack development builds and watch builds upload nothing.
* If your config already writes source maps, the plugin uploads them as they are. If it turns them off, the build prints which setting to change.

### Command options

`shake-source-maps upload <directory> [options]`

| Option | Meaning |
| --- | --- |
| `<directory>` | The output folder of your build. Every _.js.map_, _.mjs.map_ and _.cjs.map_ file in it is uploaded |
| `--app-version` | The version you pass to `Shake.start` in this build. Required |
| `--api-key` | The api key of your app. Default: the `SHAKE_API_KEY` environment variable |
| `--delete-after-upload` | Delete the source maps after the upload, so you don't deploy them |
| `--origin` | If your app has verified domains, one of them. Default: the `SHAKE_ORIGIN` environment variable |
| `--dry-run` | List the source maps, upload nothing |

Run `npx @shakebugs/source-maps --help` to see all options.

## Good to know

* **Upload the source maps of every release.** Each release has its own source maps, and Shake matches them by version.
  If you upload them later, crash reports of that version that Shake already has get readable stack traces too.
* **Keep the hashes in your script file names.** Shake picks a source map by the file name of the script, for example _index-BVjxUgqy.js_.
  Vite, webpack, Angular and Next.js add a hash of the content to these names by default, so every build has its own names.
  If two scripts in one version have the same file name, Shake can't tell them apart and uses the last one uploaded.
* **Don't deploy your source maps** if you don't want your original code to be public. Hidden source maps aren't loaded by browsers,
  but anyone can still download them by their address. Delete them after the upload with `deleteAfterUpload: true` or `--delete-after-upload`.
