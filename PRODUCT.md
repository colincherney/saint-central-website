# Product

<!-- impeccable:product-schema 1 -->

> Written from the repository on 2026-12-06 after the owner asked to skip the interview ("just dive into it"). Facts marked *(inferred)* come from the code and copy, not from a confirmed answer.

## Platform

web

## Users

People who pray, or want to, and are deciding whether to install the Saint Central app *(inferred)*. Second audience: App Store / Google Play reviewers and existing users following store-listing links to privacy, terms, content policy, child safety, EULA, support, and account deletion.

## Product Purpose

The marketing and compliance site for the Saint Central mobile app (iOS live, Android coming to Google Play). Success: a visitor understands what the app is and taps a store button; a reviewer or user lands on the exact legal or support section they were sent to.

The owner's stated goal for the 2026-12 redesign: the site should look and feel premium, "like a whole team was behind it."

## Positioning

Anonymous prayer requests, praying for others, prayer groups, journaling, and a companion ("Prayer Pals": Pip the lamb, Feather the seasonal turkey) that grows as the user keeps a rhythm of prayer. Quiet and gentle rather than social-feed loud *(inferred from copy)*.

## Operating Context

- Visitors arrive from the App Store / Play listing, word of mouth, or in-app links *(inferred)*.
- Store listings and the app deep-link to `/privacy`, `/privacy-policy`, `/support`, `/terms`, `/content-policy`, `/community-guidelines`, `/child-safety`, `/child-safety-standards`, `/eula`; these 308-redirect to `/#<id>` anchors and the matching `<details>` auto-opens. `/delete-account` is its own page.

## Capabilities and Constraints

- Next.js (App Router, v16) single page plus `/delete-account`; plain CSS in `app/globals.css`; no UI dependencies.
- Anchor ids `privacy`, `content-policy`, `child-safety`, `terms`, `eula`, `support`, `delete-account`, `download`, `app` must survive; legal sections must stay `<details>` so `components/legal-links.tsx` can open them.
- Legal, policy, and deletion wording is compliance copy: do not edit it.
- Android: shows "coming soon to Google Play" until `NEXT_PUBLIC_PLAY_STORE_URL` is set.
- Support email and store URLs live in `lib/site.ts`.

## Brand Commitments

- Name: Saint Central. Company: Saint Central LLC.
- Tagline: "A little prayer goes a long way."
- Voice: warm, small-scale, gentle ("a little light", "a little company", "room for you here").
- Assets: candle app icon (`public/app-icon.png`); Pip and Feather SVG artwork adapted from the app; app prayer icons (`components/prayer-icon.tsx`).
- The owner asked to keep the existing theme: night navy, warm cream, peach, gold, celestial details, the Prayer Pals.

## Evidence on Hand

- Real app screen content (Pray screen: levels, XP, quests, Pray actions) reproduced in `components/app-preview.tsx`.
- Scripture: Matthew 18:20.
- No testimonials, ratings, download counts, press, or reviews exist in the repo: never invent them.

## Product Principles

1. Gentle over loud: nothing on the site should feel like pressure or hype.
2. Anonymous and safe first: privacy and moderation are part of the pitch, not fine print.
3. Show the real app, not claims about it.
4. Compliance pages are first-class: a reviewer must land on the right section every time.

## Accessibility & Inclusion

Dark color scheme; respect `prefers-reduced-motion`; keyboard-operable disclosures; skip link already present *(inferred as baseline to keep)*.
