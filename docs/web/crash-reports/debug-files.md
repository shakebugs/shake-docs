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

A production build minifies your code: it shortens the names of your functions and puts your code on a few long lines.
So the stack traces of your crash reports point to names like `t` at positions like `main-BVjxUgqy.js:1:48213`.

The **source maps** of that build map these back to your original files, functions and lines.
Upload them to Shake, and your crash reports show readable stack traces. Shake calls them the debug files of your app.

Shake picks a source map by the file name of the script and by the app version you pass to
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

The package has two ways to upload:

* **A plugin for Vite and one for webpack.** You add it to your build config, and it uploads the source maps at the end of each production build.
* **The `shake-source-maps` command**, for builds that don't take these plugins, such as Angular and Next.js. You run it after the build.

Each tab below shows which one your framework uses, and how to set it up.

In the examples, `1.2.0` stands for the version of your app. You pass the same version to Shake in step 3.
The examples have no api key: the upload reads it from the environment when you build, in step 4.

<Tabs
groupId="framework"
defaultValue="react"
values={[
{ label: 'React', value: 'react'},
{ label: 'Next.js', value: 'nextjs'},
{ label: 'Vue', value: 'vue'},
{ label: 'Nuxt', value: 'nuxt'},
{ label: 'Svelte', value: 'svelte'},
{ label: 'SvelteKit', value: 'sveltekit'},
{ label: 'Angular', value: 'angular'},
{ label: 'Other', value: 'other'},
]
}>

<TabItem value="react">

Using Next.js? See the **Next.js** tab.

**If your project has a _vite.config.js_ or _vite.config.ts_ file**, add the plugin to its `plugins`, after `react()`:

```javascript title="vite.config.js"
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// highlight-next-line
import shakeSourceMaps from '@shakebugs/source-maps/vite';

export default defineConfig({
    plugins: [
        react(),
        // highlight-next-line
        shakeSourceMaps({ appVersion: '1.2.0' }),
    ],
});
```

**If it has a _webpack.config.js_ file**, add the webpack plugin to its `plugins`:

```javascript title="webpack.config.js"
// highlight-next-line
const { shakeSourceMaps } = require('@shakebugs/source-maps/webpack');

module.exports = {
    plugins: [
        // ...your other plugins
        // highlight-next-line
        shakeSourceMaps({ appVersion: '1.2.0' }),
    ],
};
```

You don't need to turn on source maps: both plugins do it, in a way that browsers never load them.

**Otherwise**, for example with Create React App, see the **Other** tab.

</TabItem>

<TabItem value="nextjs">

For Next.js 16 and later. Next.js doesn't take the plugin, so you run the upload command of the package after `next build`. Make two changes.

First, turn on the source maps of the browser scripts in _next.config.ts_:

```javascript title="next.config.ts"
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    // highlight-next-line
    productionBrowserSourceMaps: true,
};

export default nextConfig;
```

Then change the `build` script in _package.json_: build with webpack, and add the upload after it:

```json title="package.json"
"scripts": {
  // highlight-next-line
  "build": "next build --webpack && shake-source-maps upload .next/static --app-version 1.2.0 --delete-after-upload"
}
```

* `--webpack` builds with webpack instead of Turbopack, which `next build` uses by default since Next.js 16. Shake can't read the source maps of Turbopack yet.
* `--delete-after-upload` deletes the source maps after the upload. Next.js has no hidden source maps: your scripts point to them, so without it browsers would load them from your site.

</TabItem>

<TabItem value="vue">

Using Nuxt? See the **Nuxt** tab.

**If your project has a _vite.config.js_ or _vite.config.ts_ file**, add the plugin to its `plugins`, after `vue()`:

```javascript title="vite.config.js"
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
// highlight-next-line
import shakeSourceMaps from '@shakebugs/source-maps/vite';

export default defineConfig({
    plugins: [
        vue(),
        // highlight-next-line
        shakeSourceMaps({ appVersion: '1.2.0' }),
    ],
});
```

**If it has a _webpack.config.js_ file**, add the webpack plugin to its `plugins`:

```javascript title="webpack.config.js"
// highlight-next-line
const { shakeSourceMaps } = require('@shakebugs/source-maps/webpack');

module.exports = {
    plugins: [
        // ...your other plugins
        // highlight-next-line
        shakeSourceMaps({ appVersion: '1.2.0' }),
    ],
};
```

You don't need to turn on source maps: both plugins do it, in a way that browsers never load them.

**Otherwise**, for example with Vue CLI, see the **Other** tab.

</TabItem>

<TabItem value="nuxt">

For Nuxt 3 and later. Nuxt builds with Vite, but it has no _vite.config_: you set up Vite in _nuxt.config.ts_.
Add two lines there: one turns on the source maps of the browser scripts, the other adds the plugin.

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

Nuxt needs the `sourcemap` line, because it turns off source maps in production builds, and the plugin doesn't change Nuxt's settings.
`'hidden'` means browsers never load them.

If your _nuxt.config.ts_ sets `builder: 'webpack'`, see the **Other** tab.

</TabItem>

<TabItem value="svelte">

Using SvelteKit? See the **SvelteKit** tab.

**If your project has a _vite.config.js_ or _vite.config.ts_ file**, add the plugin to its `plugins`, after `svelte()`:

```javascript title="vite.config.js"
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
// highlight-next-line
import shakeSourceMaps from '@shakebugs/source-maps/vite';

export default defineConfig({
    plugins: [
        svelte(),
        // highlight-next-line
        shakeSourceMaps({ appVersion: '1.2.0' }),
    ],
});
```

You don't need to turn on source maps: the plugin does it, in a way that browsers never load them.

**Otherwise**, see the **Other** tab.

</TabItem>

<TabItem value="sveltekit">

Add the plugin to the `plugins` of _vite.config.ts_, after `sveltekit()`:

```javascript title="vite.config.ts"
import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
// highlight-next-line
import shakeSourceMaps from '@shakebugs/source-maps/vite';

export default defineConfig({
    plugins: [
        sveltekit(),
        // highlight-next-line
        shakeSourceMaps({ appVersion: '1.2.0' }),
    ],
});
```

You don't need to turn on source maps: the plugin does it, in a way that browsers never load them.
It uploads the source maps of the scripts that run in the browser, not of your server code.

</TabItem>

<TabItem value="angular">

For Angular 17 and later. Angular doesn't take build plugins, so you run the upload command of the package after `ng build`. Make two changes.

First, turn on source maps in _angular.json_, in the production configuration of your project
(`projects` → your project → `architect` → `build` → `configurations` → `production`). `hidden` means browsers never load them.

```json title="angular.json"
"production": {
  // highlight-next-line
  "sourceMap": { "scripts": true, "styles": false, "hidden": true }
}
```

Then add the upload to the `build` script in _package.json_, after `ng build`:

```json title="package.json"
"scripts": {
  // highlight-next-line
  "build": "ng build && shake-source-maps upload dist/<project-name>/browser --app-version 1.2.0"
}
```

Replace `<project-name>` with the name of your project: `ng build` writes the scripts for the browser to that folder.

</TabItem>

<TabItem value="other">

**Another app built with Vite or webpack**, for example with Preact, Solid or your own webpack config: add the plugin to the `plugins` of your config.

```javascript title="vite.config.js"
import { defineConfig } from 'vite';
// highlight-next-line
import shakeSourceMaps from '@shakebugs/source-maps/vite';

export default defineConfig({
    plugins: [
        // ...your other plugins
        // highlight-next-line
        shakeSourceMaps({ appVersion: '1.2.0' }),
    ],
});
```

```javascript title="webpack.config.js"
// highlight-next-line
const { shakeSourceMaps } = require('@shakebugs/source-maps/webpack');

module.exports = {
    plugins: [
        // ...your other plugins
        // highlight-next-line
        shakeSourceMaps({ appVersion: '1.2.0' }),
    ],
};
```

You don't need to turn on source maps: the plugin does it, in a way that browsers never load them.

**Any other build**: turn on source maps in your build tool, hidden ones if it has them, so browsers never load them.
Then add the upload to the end of the `build` script in _package.json_, with the folder your build writes the scripts to:

```json title="package.json"
"scripts": {
  // highlight-next-line
  "build": "<your build command> && shake-source-maps upload <output-folder> --app-version 1.2.0 --delete-after-upload"
}
```

The command uploads every source map in the folder, so the folder should hold only the files of this build.
`--delete-after-upload` deletes the source maps after the upload, so you don't deploy them.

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
With the command in your `build` script, the build fails.

## Upload on the dashboard

You can also upload source maps yourself, without the package:

1. Find the source maps in the output folder of your build and zip them together. You can also zip the whole output folder:
   Shake takes only the source maps of your scripts from it.
1. Open [Workspace administration → Apps](https://app.shakebugs.com/administration).
1. Click the name of your app to expand it.
1. Open the **Crashes** menu and click **Choose a file**.
1. Drop your zip file there, and enter the version of the build: the one you pass to `Shake.start`.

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

You can also run the command yourself, for example to repeat an upload that failed,
or to upload the source maps of an earlier build that you kept:

```bash title="Terminal"
SHAKE_API_KEY=<app-api-key> npx @shakebugs/source-maps upload dist --app-version 1.2.0
```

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
* **Hidden source maps are still on your site.** Browsers don't load them, but anyone who knows their address can download them,
  and see your original code. If you don't want that, delete them after the upload with `deleteAfterUpload: true` or `--delete-after-upload`.
