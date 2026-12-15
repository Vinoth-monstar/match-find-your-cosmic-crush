# ராசி Match — Find Your Cosmic Crush

A mobile-first Tamil/Tanglish, no-login entertainment game for adults (18+). All archetypes, meters, themed picks and scores are fictional. This is not astrology, psychology, a dating service or relationship advice.

## Run and publish

The project uses the managed TanStack Start / React / TypeScript / Tailwind environment. Open Preview in MonstarX; use the project-managed development/build commands in exported source. Publish from the project header when launch approvals are complete. Configure an approved domain in Project settings → Address & domains. No AI, astrology, payment or social credentials are needed.

Gameplay is entirely static/client-side and needs no database or authentication. Each screen and selection is represented in the URL; progress is also saved in sessionStorage for an optional Continue button in the current tab. The app works without browser storage.

## Content and game logic

- `src/data/zodiac.ts`: all 12 exact source Tamil/English names, archetypes, reveal text, fictional stats and 36 original deck explanations.
- `src/lib/game-engine.ts`: exact symmetric FNV-1a v1 source formula; `inspectAllPairs()` exposes 144 read-only diagnostic rows for independent tests. Tiers: 90–99 Cosmic Duo; 80–89 Cute Chaos; 70–79 Slow Burn; 65–69 Unexpected Plot Twist. Editorial deck picks are not score rankings.
- `src/lib/game-state.ts`: allowlisted signs, views, version and bounded attribution. No arbitrary redirects are used. Invalid signs/versions fail closed to a safe selection/entry screen.

## Approve a creator campaign

Edit `src/data/campaigns.ts`. `creator01` is deliberately disabled with blank hidden placeholders. Set approved `creatorName`, HTTPS `creatorLogoUrl`, verified Instagram URLs and the approved `campaignUrl`, then enable it. `/c/creator01` reuses the complete game. Unknown/disabled IDs display a friendly link to the main game. Never publish a creator identity, logo or likeness without permission. Blank social handles are hidden, not guessed. MonstarX credit always remains.

Use approved source/medium/campaign tags (letters, numbers, underscore, dash; max 64 each), e.g. `?utm_source=instagram&utm_medium=creator_collab&utm_campaign=rasi_match_launch`. Tags survive navigation and sharing. Result links contain only valid `a`, optional `b`, `v=v1` and approved attribution. A public URL printed on the exported card satisfies the campaign URL/QR requirement; there is no QR dependency. The optional feed size is not included; Story output is 1080×1920.

## Story cards and sharing

Bundled artwork, guardian videos and effects live under `public/media/`. The MonstarX GitHub sync copies text. For builds on MonstarX, `src/routes/media.$.ts` redirects missing bundled media to the pinned public GitHub asset revision. Update that revision after adding or replacing bundled media in GitHub. Browser-only Story encoding is loaded from the text files under `public/workers/` and uses pinned browser distributions.

The film-song catalogue travels with the app. To enable audio embedding in a hosted Story, use MonstarX Storage and place each six-second AAC excerpt at `public/media/cinema/soundtracks/<film-id>.m4a` with content type `audio/mp4`. Local development serves the same URL from the gitignored `.local/story-soundtracks/` folder. For a missing excerpt, the Story screen offers the silent download and the film’s Instagram song suggestion.

Canvas 2D waits for Noto Sans Tamil and Space Grotesk; whole-word wrapping keeps Tamil clusters together, with text scaling for safe areas. Font failure gives a retry plus a working result link. Creator logos require CORS; an unavailable logo is omitted without blocking the text credit. Web Share checks file support, handles cancellation without an error, and exposes Download Card, Copy Link and a selectable manual-copy field. Instagram Stories may require saving and posting manually; no automatic posting or follow verification is promised.

Static social artwork is a real 1200×630 PNG served by `/campaign-preview.png`. Managed SEO settings own metadata, robots, sitemap and llms.txt. Indexability/site URL remain controlled by the owner in Tools → Reach → SEO/GEO. Republish to apply changes live and verify published URLs before announcing launch.

## Optional privacy-conscious analytics

`analyticsEnabled` is false by default; no game activity is sent while off. Enabling it offers an optional consent notice; no events are sent before affirmative consent. Consent is per-tab and can be changed in Privacy. Browser storage denial keeps analytics off. View events are deduplicated per tab/campaign/sign context. Replay and explicit share/download/profile actions are event counts, not unique people or actual social posts/follows.

The optional first-party `/api/campaign-events` receiver independently allowlists campaign, consent, event and coarse source. It increments `campaign_event_counts` grouped by UTC day, campaign, event and coarse source only. No names, birth details, sign choices, full URLs, IPs, device IDs or fingerprints are stored in custom payloads/counters. Standard hosting request logs are separate. Core play never touches this table; the migration exists only for this optional counter. Review aggregates in Manage → Admin or Backend → Database. No public analytics dashboard is included.

The event taxonomy covers campaign_view, game_start, rasi_selected, love_vibe_view, cosmic_match_view, compatibility_view, share_attempt, share_completed, card_download, link_copied, referral_view, creator_profile_click, monstarx_profile_click and replay. Native-share completion is not proof of a social post. Pilot conversion targets in the brief are hypotheses, not claims.

## Launch review — not claimed verified

Implemented does not mean independently browser-verified. Run Tools → Quality → QA and a real-device review:

- Tamil reviewer checks all 12 names and new Tanglish lines; obtain creator/logo/domain/official-handle approvals.
- Exhaust all 144 ordered pairs, reversed symmetry, same-sign pairs, repeat/reload, Back, replay, invalid URLs and direct shared links.
- Test 320/360/390/414px and desktop, keyboard, focus, 44px targets, touch drag/return, visibility/offscreen pausing and prefers-reduced-motion.
- Test Android Chrome, iPhone Safari, Instagram in-app browser, desktop; native sharing/cancel/unsupported, clipboard denial/manual fallback, downloads and Tamil text in actual PNGs.
- Confirm 1080×1920 card text/safe areas, creator CORS behavior and actual configured public link/domain. Card contains a URL rather than a QR code.
- Measure mobile LCP (target ≤2.5s) on representative devices/networks; compilation is not performance evidence.
- Review analytics consent/disabled behavior, event deduplication, attribution and aggregate counts if enabled.
- Publish and smoke-test live metadata, 1200×630 PNG, crawl files, campaign routes, links and HTTPS. Preview checks do not verify production.

Not implemented by design: optional WebGL, optional 1080×1350 feed export, real matchmaking/profiles/messages, horoscopes/birth charts, mandatory follows, automatic Instagram posting and all out-of-scope paid/voice/AI features.
