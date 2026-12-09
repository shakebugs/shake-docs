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

## Introduction

A build can minify or obfuscate your code so function names and positions gets masked in your crash reports.
The debug files of that build map them back.

Upload the debug files of that build to Shake, in one of the [ways described below](#upload-the-debug-files), and your crash reports show readable stack traces.

The debug files of a web app are the **source map files** of its scripts.

Shake matches the files to your crash reports by the file name of the script and the app version you pass to
[`Shake.start`](/web/install/npm#setting-your-app-version), so upload the files of every release you publish.
Crash reports of that version that Shake already has are symbolicated too.

## Create the debug files

Your build tool writes the source maps when you turn them on. Use the **hidden** setting where your tool has one:
it writes the maps next to your scripts, but your scripts don't reference them, so browsers never load them.

| Build tool | Setting |
| --- | --- |
| Vite | `build: { sourcemap: 'hidden' }` in _vite.config.js_ |
| webpack | `devtool: 'hidden-source-map'` in _webpack.config.js_ |
| Rollup | `output: { sourcemap: 'hidden' }` |
| esbuild | `sourcemap: 'external'` |
| Create React App | on by default (`GENERATE_SOURCEMAP`) |
| Nuxt | `sourcemap: { client: 'hidden' }` in _nuxt.config.ts_ |
| Next.js | `productionBrowserSourceMaps: true` in _next.config.js_, and build with `next build --webpack` ([why](#nextjs)) |
| Angular | `"sourceMap": { "scripts": true, "hidden": true }` in _angular.json_ |

See [Upload the debug files](#upload-the-debug-files) for the setup of each framework.

The source maps are written to the output folder of your build, next to the scripts they belong to,
for example _dist/assets/index-BVjxUgqy.js.map_. If you use the [Vite or webpack plugin](#during-the-build-recommended),
you don't need to change your config: the plugin turns on hidden source maps itself.

Keep the debug files of every release you ship. You need the files of the exact build you published,
and a new build can produce different ones.

## Upload the debug files

You can upload the debug files in several ways. Use the one that fits how you build:

* [Manually on the dashboard](#manually-on-the-dashboard): you upload debug files yourself on the dashboard.
* [During the build](#during-the-build-recommended) (recommended): your Vite or webpack builds upload the debug files themselves, whenever they create them.
* [With the command](#with-the-command): you upload files from a terminal or a CI step, for example with other build tools or to repeat an upload that failed.

To upload with every build, use the way that fits your framework. Some frameworks need an extra step,
described under the way they use:

| Framework | Upload with |
| --- | --- |
| React, Vue, Svelte (Vite) | [The Vite plugin](#during-the-build-recommended), no extra step |
| Other webpack builds | [The webpack plugin](#during-the-build-recommended), no extra step |
| SvelteKit | The Vite plugin, [added next to SvelteKit's](#sveltekit) |
| Nuxt | The Vite plugin, and [turn on client source maps](#nuxt) |
| Angular | [The command](#with-the-command), [after `ng build`](#angular) |
| Next.js | [The command](#with-the-command), [after `next build --webpack`](#nextjs) |

### Manually on the dashboard

To upload your source map files to the Shake dashboard:

First find the source maps in the output folder of your build and zip them together. You can also zip the whole output folder,
Shake takes only the source maps of your scripts from it.

1. Visit [Workspace administration → Apps](https://app.shakebugs.com/administration)
1. Click your app name to expand it
1. Select **Crashes** menu and click **Choose a file** button
1. Drag and drop your zip file there, and enter the version of the build, the one you pass to `Shake.start`

### During the build (recommended)

Add the Shake plugin to your Vite or webpack config. After a production build finishes, it uploads the source maps that build created.

Install the plugin:

```bash title="Terminal"
// highlight-next-line
npm install --save-dev @shakebugs/source-maps
```

Add it to your config, with the version you pass to `Shake.start` in that build:

<Tabs
groupId="bundler"
defaultValue="vite"
values={[
{ label: 'Vite', value: 'vite'},
{ label: 'webpack', value: 'webpack'},
]
}>

<TabItem value="vite">

```javascript title="vite.config.js"
import { defineConfig } from 'vite';
// highlight-next-line
import shakeSourceMaps from '@shakebugs/source-maps/vite';

const appVersion = '1.2.0';

export default defineConfig({
    define: { __APP_VERSION__: JSON.stringify(appVersion) },
    // highlight-next-line
    plugins: [shakeSourceMaps({ appVersion })],
});
```

</TabItem>

<TabItem value="webpack">

```javascript title="webpack.config.js"
const webpack = require('webpack');
// highlight-next-line
const { shakeSourceMaps } = require('@shakebugs/source-maps/webpack');

const appVersion = '1.2.0';

module.exports = {
    mode: 'production',
    plugins: [
        new webpack.DefinePlugin({ __APP_VERSION__: JSON.stringify(appVersion) }),
        // highlight-next-line
        shakeSourceMaps({ appVersion }),
    ],
};
```

</TabItem>

</Tabs>

Use the same version when you start Shake:

```javascript title="index.js"
// highlight-next-line
Shake.start('app-api-key', __APP_VERSION__);
```

Set the api key of your app in the `SHAKE_API_KEY` environment variable of the build, for example when you build from the terminal:

```bash title="Terminal"
// highlight-next-line
SHAKE_API_KEY=<app-api-key> npm run build
```

:::note

Don't commit your api key to git. Pass it as an environment variable of the build, as in the example above, and in your CI store it as a secret.
You can create a separate api key for uploads in [your app settings](https://app.shakebugs.com/administration/apps),
so the key in your pages never uploads anything, and you can revoke the upload key without changing your app.

:::

What the plugin does:

* If your config doesn't turn on source maps, the plugin turns on hidden ones. If your config already writes source maps, the plugin uploads them as they are.
* It uploads only the source maps this build created. Source maps left in the output folder by earlier builds aren't uploaded again.
* It uploads after production builds only. The Vite dev server, server-side (SSR) builds, webpack development builds and watch builds upload nothing.
* The source maps stay in your output folder. Set `deleteAfterUpload: true` to delete them after the upload, so you don't deploy them.
* If your build writes no source maps, for example because your config turns them off, the build prints which setting to change.

Without the api key the build uploads nothing. If an upload fails, the build prints a message starting with `SHAKE_SCRIPT` and goes on.
Set `failBuildOnError: true` if you want it to fail the build instead.

| Option | Meaning |
| --- | --- |
| `appVersion` | The version you pass to `Shake.start` in this build. Required |
| `apiKey` | The api key of your app. Default: the `SHAKE_API_KEY` environment variable |
| `deleteAfterUpload` | `true` deletes the source maps of this build after the upload. Default `false` |
| `failBuildOnError` | `true` fails the build when an upload fails. Default `false`: the build goes on and prints a message |
| `origin` | If your app has verified domains, one of them, for example `https://app.example.com`. Default: the `SHAKE_ORIGIN` environment variable |
| `enabled` | `false` turns the upload off, for example for local builds. Default `true` |

#### SvelteKit

Set up the Vite plugin as described above, and add it next to `sveltekit()` in _vite.config.ts_. It uploads the source maps of the scripts that run in the browser.
Your server code doesn't run in the browser, so its source maps aren't uploaded.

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

#### Nuxt

Set up the Vite plugin as described above, with one extra step: Nuxt turns off the source maps of production builds,
and the plugin doesn't override your Nuxt config. Turn on hidden client source maps, and add the plugin to `vite.plugins`:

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

Only the source maps of the client build are uploaded. Without `sourcemap: { client: 'hidden' }` the build writes no source maps,
and the plugin prints a message that says so.

### With the command

Use the command with other build tools, or when you want to upload files yourself, for example to repeat an upload that failed
or to upload the files of an earlier build. It uploads every source map in the folder you give it, so empty the folder before each build.

Find your app's api key in [your app settings](https://app.shakebugs.com/administration/apps).

```bash title="Terminal"
// highlight-next-line
SHAKE_API_KEY=<app-api-key> npx @shakebugs/source-maps upload dist --app-version 1.2.0 --delete-after-upload
```

The command prints what it uploads, and ends with a success message:

```text
SHAKE_SCRIPT: uploading 3 source map(s) in 1 request(s) (version 1.2.0)
SHAKE_SCRIPT: source maps uploaded successfully, 3 stored.
```

If something goes wrong, the output starts with `SHAKE_SCRIPT` as well, and says what to fix.

**Options**

| Option | Meaning |
| --- | --- |
| `<directory>` | The output folder of your build. Every _.js.map_, _.mjs.map_ and _.cjs.map_ file in it is uploaded |
| `--app-version` | The version you pass to `Shake.start` in this build. Required |
| `--api-key` | The api key of your app. Default: the `SHAKE_API_KEY` environment variable |
| `--delete-after-upload` | Delete the source maps after the upload, so you don't deploy them |
| `--origin` | If your app has verified domains, one of them. Default: the `SHAKE_ORIGIN` environment variable |
| `--dry-run` | List the source maps, upload nothing |

Run `npx @shakebugs/source-maps --help` to see all options.

#### Angular

Angular doesn't take Vite or webpack plugins, so run the command described above after each build.

First turn on hidden source maps in the production configuration of _angular.json_:

```json title="angular.json"
"configurations": {
  "production": {
    "sourceMap": { "scripts": true, "styles": false, "hidden": true }
  }
}
```

Then build and upload the source maps of the browser output:

```bash title="Terminal"
ng build
// highlight-next-line
SHAKE_API_KEY=<app-api-key> npx @shakebugs/source-maps upload dist/<project-name>/browser --app-version 1.2.0 --delete-after-upload
```

#### Next.js

Next.js doesn't take the plugin, so run the command described above after each build.

First turn on browser source maps in _next.config.js_:

```javascript title="next.config.js"
module.exports = {
    // highlight-next-line
    productionBrowserSourceMaps: true,
};
```

Then build with webpack and upload the source maps of the browser scripts in _.next/static_:

```bash title="Terminal"
next build --webpack
// highlight-next-line
SHAKE_API_KEY=<app-api-key> npx @shakebugs/source-maps upload .next/static --app-version 1.2.0 --delete-after-upload
```

Next.js has no hidden source maps: your scripts reference their maps, so browsers can load them. Use `--delete-after-upload` so you don't deploy them.

:::note

Builds with Turbopack, the default of `next build` since Next.js 16, aren't supported yet. Turbopack names a source map differently from its script,
so Shake can't match the two. Build with `next build --webpack` until then.

:::

## Script file names

Shake picks the source map of a crash by the file name of the script, for example _index-BVjxUgqy.js_.
Vite and webpack add a hash of the content to the file names of your scripts by default, so every build has its own names.
If two scripts in one version have the same file name, Shake can't tell them apart and uses the last one uploaded,
so keep the hashes in your file names.

