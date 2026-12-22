---
id: releases
title: Release notes
---
>This page lists all updates to the Shake Web SDK.

<p class="p2 mt-40">
Other platforms → &nbsp;
<a href="/docs/ios/releases">iOS</a>&nbsp; 
<a href="/docs/android/releases">Android</a>&nbsp;
<a href="/docs/react/releases">React Native</a>&nbsp;
<a href="/docs/flutter/releases">Flutter</a>&nbsp;
<a href="/docs/chrome-extension/releases">Chrome extension</a>&nbsp;
</p>


## What's next?

What would you like us to build next? Upvote upcoming features and suggest new ideas on the [Public feedback board](https://feedback.shakebugs.com/).

## 4.1.0
<span class="tag-button">November 23, 2026</span>&nbsp;&nbsp;
<span class="tag-button green-tag-button">Latest version</span>

#### What's new

Shake now reports crashes in your web app. Uncaught errors are sent to the **Crashes** tab on your Shake dashboard, and you can ask your users to describe them. Learn more in [Crash reports](/web/crash-reports/overview).

So that an error repeated in a loop doesn't flood your dashboard, the same error within a second is reported once, and at most 10 errors are reported each time your page loads. Learn more in [Repeated errors](/web/crash-reports/overview#repeated-errors).

React, Next.js, Vue, Nuxt, Svelte, SvelteKit and Angular catch some errors themselves, so they never reach Shake as uncaught errors. Add the Shake plugin of your framework to report them too. Learn more in [Framework errors](/web/crash-reports/framework-errors).

Shake also detects app hangs in Chrome, Edge and other Chromium browsers. App hangs also show in the activity history of your reports. Learn more in [App hangs](/web/crash-reports/app-hangs).

Upload your source maps to see readable stack traces. The `@shakebugs/source-maps` plugin uploads them after every Vite or webpack build, and its command works with any build tool. Learn more in [Debug files](/web/crash-reports/debug-files).

You can now turn user feedback off with `Shake.config.isUserFeedbackEnabled`. The floating button is hidden and Shake doesn't open, while crashes and app hangs are still reported.

Your custom theme now overrides Shake's CSS variables without the `!important` flag, whether your CSS loads before or after Shake's. Themes that already use it keep working. Learn more in [Custom branding](/web/configuration-and-data/custom-branding).

#### Bug fixes

Screenshots now show gradient text, `filter`, `backdrop-filter`, `mix-blend-mode`, `mask-image` and `letter-spacing` correctly.

Fixed screenshots failing on pages that style pseudo-elements of images or form fields.

Only HTTP and HTTPS requests are now added to the session data. `data:` and `blob:` URLs never reach a server, so they're left out.

## 4.0.1
<span class="tag-button">October 12, 2026</span>&nbsp;&nbsp;

#### Bug fixes

Fixed the Shake dialog's transparent background in Safari on macOS when dark mode is enabled.

## 4.0.0
<span class="tag-button">October 1, 2026</span>&nbsp;&nbsp;

#### What's new

Shake now automatically tracks app sessions, giving you visibility into network traffic and device coverage for each release right from your Shake dashboard. Learn more in [Releases](/web/releases/overview).

## 3.3.3
<span class="tag-button">July 31, 2026</span>&nbsp;&nbsp;

#### Bug fixes

Fixed screenshot cropping position when app content is scrolled.

## 3.3.2
<span class="tag-button">March 20, 2026</span>&nbsp;&nbsp;

#### Bug fixes

OS version information is now fixed and supported only in Chromium based browsers.

## 3.3.1
<span class="tag-button">December 18, 2025</span>&nbsp;&nbsp;

#### Bug fixes

We fixed a few minor bugs that were causing problems.

## 3.3.0
<span class="tag-button">December 3, 2025</span>&nbsp;&nbsp;

#### What's new

This release of the SDK introduces powerful new features, improved capture quality, and several refinements to deliver a smoother, more reliable bug-reporting experience.

The new AI Suggestions feature helps users craft clearer reports by automatically analyzing inputs and offering meaningful description suggestion.

Shake now has a screenshot delay option that allows users to stage the screen before capturing.

We’ve upgraded to html2canvas-pro for more accurate visual rendering and improved performance.

#### Bug fixes

This update also fixes several issues, including incorrect screenshot colors on some websites and layout problems with long names in the workspace picker.

## 3.2.0
<span class="tag-button">November 5, 2025</span>&nbsp;&nbsp;

#### What's new

This release brings improvements to privacy, usability, and overall stability. 

## 3.1.2
<span class="tag-button">October 8, 2025</span>&nbsp;&nbsp;

#### What's new

We improved performance of session replay recording which was slowing down websites.

## 3.1.1
<span class="tag-button">September 22, 2025</span>&nbsp;&nbsp;

#### What's new

This update introduces a brand-new screenshot capture flow — users can now choose to capture just part of the screen 
instead of the entire display. 

We’ve also added sound effects for a more interactive experience and made several minor design improvements to polish the interface.

#### Bug fixes

A bug related to streaming network requests has been fixed for smoother performance.

## 3.0.1
<span class="tag-button">September 2, 2025</span>&nbsp;&nbsp;

#### Bug fixes

The white background color issue of the Shake extension on some websites has been fixed.

A bug that caused pages to freeze on certain websites has been resolved.

## 3.0.0
<span class="tag-button">August 1, 2025</span>&nbsp;&nbsp;

#### What's new

We’ve redesigned the Shake extension interface to provide a cleaner, more intuitive experience that’s easier and more pleasant to use.

#### Bug fixes

We’ve fixed several bugs that were causing the interface to freeze, resulting in a smoother and more stable experience overall.

## 2.12.3
<span class="tag-button">June 6, 2025</span>&nbsp;&nbsp;

#### Bug fixes

We improved app archiving mechanism, network requests are now not sent if your app is archived on the dashboard.

## 2.12.2
<span class="tag-button">May 12, 2025</span>&nbsp;&nbsp;

#### Bug fixes

We fixed a few minor bugs in network requests interceptor.

## 2.12.1
<span class="tag-button">May 6, 2025</span>&nbsp;&nbsp;

#### Bug fixes

We fixed a few minor bugs that were causing problems. Shake is now more stable and runs even smoother.

## 2.12.0
<span class="tag-button">April 18, 2025</span>&nbsp;&nbsp;

#### What's new

We've improved Shake performance and feel. Shake is now more stable and runs even smoother.

## 2.11.0
<span class="tag-button">March 28, 2025</span>&nbsp;&nbsp;

#### What's new

- [Shake's been translated](https://help.shakebugs.com/en/articles/3392092-which-languages-has-shake-sdk-been-translated-to) to other languages
- Collecting full URL instead relative path
- Performance optimization

## 2.10.0
<span class="tag-button">March 13, 2025</span>&nbsp;&nbsp;

#### What's new

- Marking bugs on screenshots is now smoother and easier
- Shake now tracks _fetch_ network requests together with _xhr_

#### Bug fixes

We fixed a few minor bugs that were causing problems.

## 2.9.0
<span class="tag-button">November 26, 2024</span>&nbsp;&nbsp;

#### What's new

We've added a new feature - [Session replay](/web/configuration-and-data/session-replay).

## 2.8.0
<span class="tag-button">November 22, 2024</span>&nbsp;&nbsp;

#### What's new

We've improved Shake performance and feel. Shake is now more stable and runs even smoother.

## 2.7.0
<span class="tag-button">November 8, 2024</span>&nbsp;&nbsp;

#### What's new

Shake SDK install process is now smoother - you don't need to set domain name in Shake.start method anymore.
Instead, control permitted domains from your dashboard.

## 2.6.0
<span class="tag-button">October 31, 2024</span>&nbsp;&nbsp;

#### What's new

Introducing [Custom branding](/web/configuration-and-data/custom-branding)! 🎨️

From now you can customize the appearance of the Shake SDK with your brand's colors,
fonts, and more and align the SDK with your brand's identity for a consistent user experience.

## 2.5.1
<span class="tag-button">October 11, 2024</span>&nbsp;&nbsp;

#### Bug fixes

We fixed a few minor bugs that were causing problems. Shake is now more stable and runs even smoother.

## 2.5.0
<span class="tag-button">October 2, 2024</span>&nbsp;&nbsp;

#### What's new

[Data privacy is enhanced](/web/configuration-and-data/manage-sensitive-data) by filtering sensitive information directly on the device, ensuring it never reaches Shake servers. 
Shake also allows you to manage and control what network requests data is sent to third-party services.

#### Bug fixes

- Console logs with multiple output parameters are properly captured.  
- Speed of opening Shake when new message is received is improved.

## 2.4.0
<span class="tag-button">September 19, 2024</span>&nbsp;&nbsp;

#### What's new

We're excited to announce the latest feature in our SDK, which allows you to [create a custom feedback form](/web/configuration-and-data/custom-forms).
Now you can collect even more detailed information from your users and tailor the form to your specific needs.
Say goodbye to generic feedback form and hello to personalized data collection!

## 2.3.1
<span class="tag-button">September 11, 2024</span>&nbsp;&nbsp;

#### Bug fixes

We fixed a few minor bugs that were causing problems. Shake is now more stable and runs even smoother.

## 2.3.0
<span class="tag-button">September 5, 2024</span>&nbsp;&nbsp;

#### What's new

[App users module](/web/users/overview) is added. 

This module enables you to see a list of your app users, their attributes and tickets on your Shake dashboard.
You can now chat with app users to provide you more details about their reported tickets.

## 2.2.0
<span class="tag-button">August 28, 2024</span>&nbsp;&nbsp;

#### What's new

We've integrated Shake with Fullstory. If your website is using Fullstory for customer behavior analytics, 
Fullstory session link will automatically be visible on Shake dashboard.

## 2.1.3
<span class="tag-button">July 25, 2024</span>&nbsp;&nbsp;

#### Bug fixes

We fixed a few minor bugs that were causing problems. Shake is now more stable and runs even smoother.

## 2.1.2
<span class="tag-button">July 19, 2024</span>&nbsp;&nbsp;

#### What's new

We've added a few animations, redesigned drawing toolbox and fixed a few minor issues

## 2.1.1
<span class="tag-button">June 21, 2024</span>&nbsp;&nbsp;

#### Bug fixes

We've fixed a bug that blocks sending reports on some devices.

## 2.1.0
<span class="tag-button">June 6, 2024</span>&nbsp;&nbsp;

#### What's new

Users can now attach additional files together with regular screenshot and videos directly from the Shake.
This new feature makes it easier to provide detailed feedback in bug reports.

## 2.0.0
<span class="tag-button">May 27, 2024</span>&nbsp;&nbsp;

#### What's new

We've introduced api keys. Use api key instead client id and client secret for [starting Shake](/web/install/npm#initialize-shake).
This improves security and control - you can create multiple api keys or delete old ones if needed.

## 1.1.0
<span class="tag-button">May 15, 2024</span>&nbsp;&nbsp;

#### What's new

We've added [activity history](/web/configuration-and-data/activity-history) feature to the SDK. Shake tracks user's interaction with your app, their network traffic,
logs and system events, and automatically attaches all of those to the ticket.

Now you can get rid of bugs easier!

## 1.0.0
<span class="tag-button">April 16, 2024</span>&nbsp;&nbsp;

#### What's new

First version of Shake SDK for browsers, built completely in pure Javascript. This version supports basic operations
for User Feedback module like sending tickets with automatically attached data, silent reports, custom metadata and 
attaching manual screen recording and screenshot.
