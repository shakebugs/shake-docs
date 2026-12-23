---
id: releases
title: Release notes
---
>This page lists all updates to the Shake iOS SDK.

<p class="p2 mt-40">
Other platforms → &nbsp;
<a href="/docs/android/releases">Android</a>&nbsp;
<a href="/docs/react/releases">React Native</a>&nbsp; 
<a href="/docs/flutter/releases">Flutter</a>&nbsp;
<a href="/docs/web/releases">Web</a>&nbsp;
<a href="/docs/chrome-extension/releases">Chrome extension</a>&nbsp;
</p>


## What's next?

What would you like us to build next? Upvote upcoming features and suggest new ideas on the [Public feedback board](https://feedback.shakebugs.com/).

## 18.2.0
<span class="tag-button">December 22, 2026</span>&nbsp;&nbsp;
<span class="tag-button green-tag-button">Latest version</span>

#### What's new

iOS 15.0 is now the minimum supported version, since Xcode 27 doesn't build apps for older versions.

CocoaPods is now a legacy installation method. CocoaPods Trunk became read-only on December 2nd 2026, so this version isn't published there, and `pod 'Shake'` stays on 18.1.0. We recommend adding Shake with [Swift Package Manager](/ios/install/spm). If you keep using CocoaPods, install Shake from GitHub as described in [CocoaPods](/ios/install/cocoapods).

We added support for React Native and Flutter crash reporting.

The activity history now shows crashes and app hangs. A hang is added when it's detected, and again when your app recovers or is terminated while frozen. Every crash report's activity history ends with its crash.

You can now detect app hangs while a debugger is attached, to test them while debugging. It's off by default, turn it on with `isAnrDetectionWithDebuggerEnabled`. Learn more in [App hangs](/ios/crash-reports/app-hangs#detect-while-debugging).

Errors you report with `Shake.handleError` are now limited, so an error reported in a loop doesn't flood your dashboard. The same error within a second is reported once, and at most 10 errors are reported each time your app runs. Learn more in [Repeated errors](/ios/crash-reports/overview#repeated-errors).

#### Bug fixes

On iOS 26 and later, the back button on Shake screens responds to taps, the large title shows after you move between screens, and the back arrow, the unread dot and the navigation bar buttons look right.

Reports show the total memory of the device again. Since 18.0.0 they showed the free memory instead.

A crash that happens while Shake is open is now reported without a screenshot and a screen recording. Before, the report could get a screenshot of Shake and the screen recording your user was making for a bug report.

Only HTTP and HTTPS requests are now added to the session data. `data:` and `blob:` URLs never reach a server, so they're left out.

## 18.1.0
<span class="tag-button">October 27, 2026</span>&nbsp;&nbsp;

#### What's new

Shake now detects app hangs — moments when your app's main thread freezes and stops responding. Hangs are reported to the **Crashes** tab on your Shake dashboard, along with whether the app recovered or was terminated while frozen. Detection is enabled by default and the threshold is configurable. Learn more in [App hangs](/ios/crash-reports/app-hangs).

Crash reporting is now enabled by default. If you'd like to turn it off, set the `isCrashReportingEnabled` flag to `false` before calling the `Shake.start` method. Learn more in [Crash reports](/ios/crash-reports/enable).

## 18.0.0
<span class="tag-button">October 1, 2026</span>&nbsp;&nbsp;

#### What's new

Shake now automatically tracks app sessions, giving you visibility into network traffic and device coverage for each release right from your Shake dashboard. Learn more in [Releases](/ios/releases/overview).

## 17.2.5
<span class="tag-button">May 8, 2026</span>&nbsp;&nbsp;

#### Bug fixes

Fixed disappearing toolbar bug and screenshot capture crash during transitions.

#### What's new

Shake submit listener is called on **New chat** button press on the Home screen.

## 17.2.4
<span class="tag-button">March 30, 2026</span>&nbsp;&nbsp;

#### Bug fixes

Fixed toolbar and title color issues, resolved nullability warnings, and addressed a crash that occurred when uploading files.

## 17.2.3
<span class="tag-button">February 12, 2026</span>&nbsp;&nbsp;

#### What's new

Write-Ahead Logging (WAL) mode has been enabled for the Shake database.

## 17.2.2
<span class="tag-button">January 16, 2026</span>&nbsp;&nbsp;

#### Bug fixes

We fixed a few minor bugs that were causing problems.

## 17.2.1
<span class="tag-button">December 16, 2025</span>&nbsp;&nbsp;

#### Bug fixes

We fixed a few minor bugs that were causing problems.

## 17.2.0
<span class="tag-button">August 27, 2025</span>&nbsp;&nbsp;

#### What's new

We've changed [custom logs](/ios/configuration-and-data/activity-history.md#custom-logs) naming to avoid name clashes
with other SDKs.

## 17.1.2
<span class="tag-button">May 26, 2025</span>&nbsp;&nbsp;

#### Bug fixes

We improved app archiving mechanism, network requests are now not sent if your app is archived on the dashboard.

## 17.1.1
<span class="tag-button">May 9, 2025</span>&nbsp;&nbsp;

#### Bug fixes

We've fixed touch and gesture glitches on iOS 18.

## 17.1.0
<span class="tag-button">December 16, 2024</span>&nbsp;&nbsp;

#### Bug fixes

We fixed a few minor bugs that were causing problems.

## 17.0.2
<span class="tag-button">October 28, 2024</span>&nbsp;&nbsp;

#### Bug fixes

Bitcode is removed from Shake library.

## 17.0.1
<span class="tag-button">August 19, 2024</span>&nbsp;&nbsp;

#### Bug fixes

We've updated shake detection mechanism. Shake detection is not much smoother on iPad devices.

## 17.0.0
<span class="tag-button">May 27, 2024</span>&nbsp;&nbsp;

#### What's new

We've introduced api keys. Use api key instead client id and client secret for [starting Shake](/ios/install/setup-spm.md#initialize-shake).
This improves security and control - you can create multiple api keys or delete old ones if needed.

## 16.2.5
<span class="tag-button">April 24, 2024</span>&nbsp;&nbsp;

#### Bug fixes

We fixed a few minor bugs that were causing problems.

## 16.2.4
<span class="tag-button">April 11, 2024</span>&nbsp;&nbsp;

#### What's new

This version contains Privacy manifest file. Disk space metric is removed from tickets due to Apple requirements.

## 16.2.3
<span class="tag-button">January 31, 2024</span>&nbsp;&nbsp;

#### What's new

This version now contains Danish translations, which additionally extends [the lists of languages into which Shake's been translated](https://help.shakebugs.com/en/articles/3392092-which-languages-has-shake-sdk-been-translated-to).

## 16.2.2
<span class="tag-button">September 11, 2023</span>&nbsp;&nbsp;

#### What's new

We know it's important to keep your dashboard clean and well organized, that's why you can now simply [add tags](/ios/configuration-and-data/ticket-tags) to your tickets programmatically via code.

## 16.2.1
<span class="tag-button">July 20, 2023</span>&nbsp;&nbsp;

#### What's new

From now, you can  [execute a block of code](/ios/configuration-and-data/callbacks) when certain actions are triggered within Shake.

This version now contains Turkish, Korean and Dutch translations, which additionally extend [the lists of languages into which Shake's been translated](https://help.shakebugs.com/en/articles/3392092-which-languages-has-shake-sdk-been-translated-to).

#### Bug fixes

We fixed a few minor bugs that were causing problems. Shake is now more stable and runs even smoother.

## 16.2.0
<span class="tag-button">May 24, 2023</span>&nbsp;&nbsp;

#### What's new

We’ve made it possible for users to open a New [chat](/ios/user-feedback/invoke) without submitting a New ticket.  
Additionally, you can [customize Shake home screen buttons](/ios/configuration-and-data/home-screen) according to your taste.

Chat notifications are upgraded with push notifications, so users can [receive chat notifications even when app is closed](/ios/users/chat#notifications).
Also, there’s now a neat seen indicator that tells you exactly if the message was seen or not. :rocket:

## 16.1.0
<span class="tag-button">May 2, 2023</span>&nbsp;&nbsp;

#### What's new

Introducing [Custom branding](/ios/configuration-and-data/custom-branding)! 🎨️

From now you can customize the appearance of the Shake SDK with your brand's colors,
fonts, and more and align the SDK with your brand's identity for a consistent user experience.

## 16.0.0
<span class="tag-button">March 30, 2023</span>&nbsp;&nbsp;

#### What's new

We're excited to announce the latest feature in our SDK, which allows you to [create a custom feedback form](/ios/configuration-and-data/custom-forms). 
Now you can collect even more detailed information from your users and tailor the form to your specific needs.
Say goodbye to generic feedback form and hello to personalized data collection!

## 15.3.1
<span class="tag-button">January 31, 2023</span>&nbsp;&nbsp;

#### Bug fixes

We happily squashed a few pesky bugs.

## 15.3.0
<span class="tag-button">June 23, 2022</span>&nbsp;&nbsp;

#### What's new
The [unread chat messages listener](/ios/users/chat/#unread-messages) is now available in Shake. Anywhere in your app, you can show a user how many unread messages in Shake they have.

#### Bug fixes
Whoops! If you passed null to Shake user register or update methods, that would crash your app. Is crashing any good? No — so we knew what to do. Now everything works smoothly.
While we were at it, we patched a few other obscure edge cases that you were not even aware of. 


## 15.2.0
<span class="tag-button">April 5, 2022</span>&nbsp;&nbsp;

#### What's new
The former Inspect screen has turned into an entire [Inspect section](/ios/shake-ui/inspect-section). Your testers can now browse, filter and share ticket's Activity history, inspect every log, see Ticket metadata, User metadata and the stack trace — all without ever leaving your app.

#### Bug fixes
We fixed a few minor bugs that were causing problems. Shake is now more stable and runs even smoother.

## 15.1.2
<span class="tag-button">February 28, 2022</span>&nbsp;&nbsp;

#### Bug fixes

We happily squashed a few pesky bugs.

## 15.1.1
<span class="tag-button">January 19, 2022</span>&nbsp;&nbsp;

#### What's new

Improved internal logging.

We have added even more bugs to avoid losing our jobs.

#### Bug fixes

We fixed a bug that caused the entered email address to not persist across tickets.

An internal crash related to a read-write problem of the multithreaded environment has been addressed.

Some users that manage their app versions with Xcode reported that the activity history has disappeared on their Shake dashboard. This issue has now been resolved — Shake will always obtain a correct SDK version, regardless of the Info.plist settings.

## 15.1.0
<span class="tag-button">December 20, 2021</span>&nbsp;&nbsp;

#### What's new

[Chat](/ios/shake-ui/chat-screen.md), the most popular feature on the Public feedback board, is now available.

#### Bug fixes

There were a few minor bugs that caused problems, like bugs do. We fixed those and improved SDK stability too.

## 15.0.2
<span class="tag-button">October 27, 2021</span>&nbsp;&nbsp;

#### What's new

Not all of you love the default Shake color. Now, whenever users open it, Shake can appear in your brand color.

This version now contains Russian, Italian, Polish, Latvian, Estonian and Thai translations, which additionally extend [the lists of languages into which Shake's been translated](https://help.shakebugs.com/en/articles/3392092-which-languages-has-shake-sdk-been-translated-to).
Your users whose default device language is set to one of these will automatically see Shake in their language.

## 15.0.1
<span class="tag-button">October 14, 2021</span>&nbsp;&nbsp;

#### Bug fixes

We happily squashed a few pesky bugs.

## 15.0.0
<span class="tag-button">September 21, 2021</span>&nbsp;&nbsp;

#### What's new

We've completely [redesigned Shake](/ios/shake-ui/home-screen.md) to continue delivering you more and more options in a scalable manner.
It also started supporting dark and light themes, so it can beautifully fit into your app in either case.

We introduced a [Home screen](/ios/shake-ui/home-screen.md) where [your users](/ios/users/overview.md) can see tickets they previously reported.
