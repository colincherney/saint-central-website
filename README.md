# Saint Central

A single-page Next.js website for the Saint Central mobile app. It keeps the app’s nighttime theme of navy, warm cream, peach, and gold, and lays the page out like a Book of Hours on night vellum. Each section has a text block and a margin column for notes, divided by a gold rule. The headline opens with a gilded initial with a candle burning at its apex. The Pray screen sits in an arched frame, and the Prayer Pals appear as bestiary plates. Type is the Alegreya family (display, small caps, and sans), self-hosted through `next/font`. The illustrated Pray preview and Prayer Pals use artwork adapted from the original app. Design direction and tokens are recorded in `DESIGN.md` and `.impeccable/`.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm install
npm run dev
```

```sh
npm run typecheck
npm run build
npm start
```

## Deploy to Vercel

Push this project to the `colincherney/saint-central-website` GitHub repository, then import that repository at [Vercel New Project](https://vercel.com/new). Choose the Next.js framework preset and leave the root directory and build settings at their defaults. Deploy the project. Once the GitHub integration is connected, pushes to the production branch automatically trigger production deployments. Other branches receive preview deployments.

The supplied support email and App Store link are configured in `lib/site.ts`. The Google Play link is empty until the Android listing is public, so the site shows “Android: coming soon to Google Play” in place of the Android download button. When the listing goes live, set `NEXT_PUBLIC_PLAY_STORE_URL` in Vercel (or `playStoreUrl` in `lib/site.ts`) to `https://play.google.com/store/apps/details?id=com.saintcentral.app` and redeploy. Deployment works with zero environment variables. To override those values or add a canonical website URL, set the optional variables shown in `.env.example` in Vercel and redeploy. `NEXT_PUBLIC_SITE_URL` should be your final production URL, including `https://`.

## App listing links

The site is one page. These convenient paths redirect to its corresponding sections. Legal and deletion sections expand automatically when opened from a link.

- `/privacy` and `/privacy-policy`
- `/support`
- `/terms`
- `/content-policy` and `/community-guidelines`
- `/child-safety` and `/child-safety-standards`
- `/eula`

`/delete-account` is a separate page (see below). The EULA section links to Apple’s [Standard EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) for iOS and to the license in the terms for Android.

## Store listing URLs

| Field | URL |
| --- | --- |
| Privacy policy (App Store and Google Play) | `/privacy` |
| Terms of use (linked from the app) | `/terms` |
| Support / contact | `/support` |
| Google Play account deletion (Data safety and Data deletion) | `/delete-account` |
| Google Play “delete some data” (optional) | `/delete-account#delete-data` |
| Google Play child safety standards | `/child-safety` |
| App Store license agreement | Apple’s Standard EULA |

Prefix each path with the production domain, for example `https://saintcentral.app/privacy`.

## Account deletion page

`/delete-account` is a standalone page (`app/delete-account/page.tsx`), not a redirect. Use it as the Google Play Console account deletion URL, and `/delete-account#delete-data` as the optional URL for deleting some data without deleting the account. It names the app, gives the in-app steps, offers an email request that works without the app, lists what is deleted and what is kept and for how long, and covers subscriptions and guest sessions. The page is linked from the footer, the support FAQ, and the privacy policy.

The deleted-data list follows the `delete-account` edge function in `colincherney/prayer` and the production foreign keys checked on November 30, 2026: deleting a user in `auth.users` cascades to every user table, including groups the user created and the prayers in them. To fulfill an email request, verify the sender controls the account email, then delete the user in Supabase under Authentication → Users. The page promises email requests are completed within 30 days and that backup and log copies generally expire within 30 days. Confirm both against your Supabase plan and provider settings, and update the page if they change.

## Policy content

### Android

The site covers both iPhone and Android. Download buttons appear in the hero and in the closing section (`#download`, the target of the header’s “Get the app”). The support FAQ gives App Store and Google Play steps for subscriptions, restores, and refunds. The privacy policy names Google Play billing and Firebase Cloud Messaging (Android push through Expo) and the in-app content reports. It also states there are no ads, no data sales, and no location, contacts, photos, or advertising identifiers, matching the Data safety answers in the app repository’s `docs/android-release.md`. Apple’s Standard EULA covers only App Store copies, so the terms add a license grant, disclaimers, a limitation of liability, and termination that apply on Android. They don’t set a governing law or venue; add one if your counsel wants it.

The Child Safety Standards section (`components/child-safety.tsx`) covers the zero-tolerance policy on child sexual abuse and exploitation, prevention (anonymity, moderation before posting, in-app reports), response (removal, account termination, NCMEC reporting), how to report, and the designated child safety contact. Google Play requires published standards for apps in the Social and Dating categories. Saint Central is listed as Lifestyle, but the section is ready if Play asks. In Play Console, enter the same support address as the child safety point of contact, or update the section if you name someone else.

### Company and dates

The legal company name, Saint Central LLC, is set once as `site.company` in `lib/site.ts`. It appears in the footer copyright, as the party in the privacy policy and terms of use, as the iOS app's licensor in the EULA section, on the account deletion page, and in the `publisher` metadata. “Saint Central” alone still refers to the app and brand. The privacy policy, terms, content policy, child safety standards, and deletion page were revised on November 30, 2026 for the company name and the Android release.

The Content Policy explains posting requirements, anonymity, allowed difficult topics, prohibited content, moderation, and support review requests. It is linked from the footer, support FAQ, and terms, and opens automatically at `/content-policy` or `/community-guidelines`. Content and terms were updated on November 17, 2026 after reviewing [`colincherney/prayer` at commit `93a4e0b`](https://github.com/colincherney/prayer/tree/93a4e0b42e71d097f1af967e71e91c0786adc35a), including the `submit-prayer`, `submit-pair-intent`, `submit-prayer-update`, and `submit-reflection` moderation functions and the corresponding app screens. The app currently shows different encouragement limits in community and group screens, so the policy directs members to the limit shown in the app. This website change does not add a policy link or acceptance screen inside the mobile app.

Privacy and support copy follows the Prayer repository’s account, guest, prayer-sharing, group, journal, moderation, notification, purchase, and deletion implementation as inspected on November 14, 2026. It identifies Supabase, Expo, Apple, RevenueCat, OpenAI, and Vercel. Confirm the wording against your production service-provider configuration, retention practices, supported audiences, and actual business details before using it for an App Store submission. Revise the text and date when those practices change.
