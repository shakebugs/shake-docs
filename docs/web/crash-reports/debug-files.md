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

Open the tab of your framework. For a React, Vue or Svelte app, open the tab of the tool that builds it:
**Vite** or **webpack**, whichever your _package.json_ lists.

In the examples, `1.2.0` stands for the version of your app. You pass the same version to Shake in step 3.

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

Add the plugin to the `plugins` of _vite.config.js_, after the plugin of your framework:

```javascript title="vite.config.js"
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react'; // or the plugin of Vue or Svelte
// highlight-next-line
import shakeSourceMaps from '@shakebugs/source-maps/vite';

export default defineConfig({
    // highlight-next-line
    plugins: [react(), shakeSourceMaps({ appVersion: '1.2.0' })],
});
```

You don't need to turn on source maps: the plugin does it, in a way that browsers never load them.

</TabItem>

<TabItem value="webpack">

Add the plugin to the `plugins` of _webpack.config.js_:

```javascript title="webpack.config.js"
// highlight-next-line
const { shakeSourceMaps } = require('@shakebugs/source-maps/webpack');

module.exports = {
    // ...the rest of your config
    plugins: [
        // ...your other plugins
        // highlight-next-line
        shakeSourceMaps({ appVersion: '1.2.0' }),
    ],
};
```

You don't need to turn on source maps: the plugin does it, in a way that browsers never load them.

Create React App doesn't let you change its webpack config. For it, use [the command](#other-build-tools) instead.

</TabItem>

<TabItem value="sveltekit">

Add the plugin to the `plugins` of _vite.config.ts_, after `sveltekit()`:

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

You don't need to turn on source maps: the plugin does it, in a way that browsers never load them.
It uploads the source maps of the scripts that run in the browser, not of your server code.

</TabItem>

<TabItem value="nuxt">

Add two lines to _nuxt.config.ts_: one turns on the source maps of the browser scripts, the other adds the plugin.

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

</TabItem>

<TabItem value="angular">

Angular doesn't take build plugins, so you run the upload command of the package after `ng build`. Make two changes.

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
  "build": "ng build && shake-source-maps upload dist/<project-name>/browser --app-version 1.2.0 --delete-after-upload"
}
```

Replace `<project-name>` with the name of your project: `ng build` writes the scripts for the browser to that folder.
`--delete-after-upload` deletes the source maps after the upload, so you don't deploy them.

</TabItem>

<TabItem value="nextjs">

Next.js doesn't take the plugin, so you run the upload command of the package after `next build`. Make two changes.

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

* `--webpack`: Shake can't read the source maps of Turbopack yet, which `next build` uses by default since Next.js 16.
* `--delete-after-upload` deletes the source maps after the upload. Next.js has no hidden source maps, so without it browsers could load them from your site.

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
With the command in your `build` script, the build fails.

## Other build tools

With other build tools, turn on source maps yourself and upload them with the command after the build.

Use the **hidden** setting where your tool has one: the source maps are written next to your scripts,
but your scripts don't reference them, so browsers never load them.

| Build tool | Setting |
| --- | --- |
| Rollup | `output: { sourcemap: 'hidden' }` |
| esbuild | `sourcemap: 'external'` |
| Create React App | on by default (`GENERATE_SOURCEMAP`) |

Then upload the source maps of the output folder of your build, for example at the end of your `build` script or in a CI step:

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
