---
id: cocoapods
title: CocoaPods (legacy)
sidebar_label: CocoaPods (legacy)
---
import useBaseUrl from '@docusaurus/useBaseUrl';

> Learn how to add Shake to an iOS app that already uses CocoaPods.

<p class="p2 mt-40">
You're viewing the iOS docs. Other platforms → &nbsp;
<a href="/docs/android/installation">Android</a>&nbsp;
<a href="/docs/react/installation">React Native</a>&nbsp; 
<a href="/docs/flutter/installation">Flutter</a>&nbsp;
<a href="/docs/web/install/npm">Web</a>&nbsp;
<a href="/docs/chrome-extension/installation">Chrome extension</a>&nbsp;
</p>


:::caution CocoaPods is a legacy installation method

CocoaPods Trunk became read-only on December 2nd 2026, so new Shake versions are no longer published there.
The last Shake version available as plain `pod 'Shake'` is 18.1.0.
This page shows how to install new versions straight from the Shake GitHub repository, for projects that already use CocoaPods.

For new projects, use [Swift Package Manager](/docs/ios/install/spm).
To move an existing project, see [Moving to Swift Package Manager](#moving-to-swift-package-manager).

:::

:::note

Shake SDK is distributed as a binary package, more specifically an XCFramework,
so make sure you're running CocoaPods 1.9 or newer.

:::

## Create a new app on Dashboard

Visit your [Shake Dashboard](https://app.shakebugs.com) and add a new Native iOS app by clicking the *Add new app* button located in the bottom right corner.

<table class="media-container media-container-highlighted mt-40 mb-40">
<img
  alt="Add new app"
  width="380"
  src={useBaseUrl('img/add-new-app-button.png')}
/>
</table>

Once you're done, you're ready to proceed with the steps below.

## Add Shake to your Podfile

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import IosPodBlock from '@site/src/base/IosPodBlock';

<Tabs
groupId="ios"
defaultValue="swift"
values={[
{ label: 'Objective-C', value: 'objectivec'},
{ label: 'Swift', value: 'swift'},
]
}>

<TabItem value="objectivec">

<IosPodBlock/>

</TabItem>

<TabItem value="swift">

<IosPodBlock useFrameworks/>

</TabItem>
</Tabs>

import IosVersion from '@site/src/base/IosVersion';

Then, run the `pod install` command in your terminal.

To update Shake later, change the `:tag` to the new version (the latest is <IosVersion/>) and run `pod update Shake`.

## Initialize Shake

Initialize Shake in the `didFinishLaunchingWithOptions` callback of your _AppDelegate_.
Make sure that your iOS application bundleId matches the application _bundleId_ saved in the Shake dashboard.
Replace `app-api-key` with the actual value you have in [your app settings](https://app.shakebugs.com/administration/apps):

<Tabs
groupId="ios"
defaultValue="swift"
values={[
{ label: 'Objective-C', value: 'objectivec'},
{ label: 'Swift', value: 'swift'},
]
}>

<TabItem value="objectivec">

```objectivec title="AppDelegate.m"
#import "AppDelegate.h"
// highlight-next-line
@import Shake;

@implementation AppDelegate
- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions {
    // highlight-next-line
    [SHKShake startWithApiKey:@"app-api-key"];
    return YES;
}
@end
```

</TabItem>

<TabItem value="swift">

```swift title="AppDelegate.swift"
import UIKit
// highlight-next-line
import Shake

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplicationLaunchOptionsKey: Any]?) -> Bool {
            // highlight-next-line
            Shake.start(apiKey: "app-api-key")
            return true
    }
}
```

</TabItem>
</Tabs>

:::note

Some of the Shake features use swizzling.
To avoid swizzling conflicts, call `Shake.start()` before initializing other frameworks.

:::

Build and run your project by selecting _Run → Run_ in the menu bar.

## Conditional initialization

We recommend initializing Shake in the entry point of your app.
However, depending on your app, you'll want to initialize Shake just in a specific conditions, depending on your app data.
You can do it as shown in the example below when your app data is available:

<Tabs
groupId="ios"
defaultValue="swift"
values={[
{ label: 'Objective-C', value: 'objectivec'},
{ label: 'Swift', value: 'swift'},
]
}>

<TabItem value="objectivec">

```objectivec title="Main.m"
#import "Main.h"
// highlight-next-line
@import Shake;

@implementation MainVC

- (void)viewDidLoad {
  [super viewDidLoad];

  if ([User isTester]) {
    // highlight-next-line
    [SHKShake startWithApiKey:@"app-api-key"];
  }
}
```

</TabItem>

<TabItem value="swift">

```swift title="Main.swift"
import UIKit
// highlight-next-line
import Shake

class MainVC: UIViewController {

  override func viewDidLoad() {
    super.viewDidLoad()
    title = "Main"

    if User.isTester() {
         // highlight-next-line
         Shake.start(apiKey: "app-api-key")
    }
  }
}
```

</TabItem>
</Tabs>

## Visit your Shake dashboard

Follow the instructions there to send your first feedback with Shake and you're all set.

## SDK customizations

Now that Shake SDK is in your app and you have sent the first feedback for fun, everything else is optional.
As the next step, try the three most popular SDK customizations:

<div class="featuresList">
    <div>
        <img src="/docs/img/screen-recording@2x.png" alt="Turn on auto screen recording"/>
        <p><a href="/docs/ios/configuration-and-data/auto-screen-recording">Turn on auto screen recording</a></p>
    </div>
    <div>
        <img src="/docs/img/steps-to-reproduce@2x.png" alt="Tweak logging to your debugging needs"/>
        <p><a href="/docs/ios/configuration-and-data/activity-history">Tweak logging to your debugging needs</a></p>
    </div>
    <div>
        <img src="/docs/img/feature-custom-ticket-data@2x.png" alt="Custom Ticket data"/>
        <p><a href="/docs/ios/configuration-and-data/ticket-metadata">Custom Ticket data</a></p>
    </div>
</div>

## Moving to Swift Package Manager

1. Remove the `pod 'Shake'` line from your _Podfile_ and run `pod install`.
2. Add Shake with Swift Package Manager as described in [Install the Shake Package](/docs/ios/install/spm#install-the-shake-package).
3. Build your app. Your Shake code stays the same, since `import Shake` and `@import Shake` work with both.

If Shake was the only pod in your project, you can also [remove CocoaPods](https://github.com/CocoaPods/cocoapods-deintegrate) from it.
