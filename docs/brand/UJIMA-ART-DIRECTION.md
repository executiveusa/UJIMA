# UJIMA — art direction lock
Status: **owner-selected visual direction (option 2)**, 2026-12-27. Copy below is the recommended draft pending owner sign-off and comprehension testing. No production change yet.

![Owner-selected option 2 visual reference](option-02-reference.webp)

## What is locked
- Brand: UJIMA. Groundwork is the first offer, not a replacement brand. Meaning: collective work and responsibility.
- Visual world: a full-bleed, original, cinematic urban watercolor-and-ink neighborhood, taking the successful BARS/TARS architectural watercolor approach into a new Ujima-specific world. It is an illustration of what community work can look like, not documentary evidence of a real client.
- Composition: elevated neighborhood block, layered brick buildings, community arts center, gym, rooftop garden, market, residents actively working together, distant Seattle skyline/water/mountains. Wide bright open sky above center for readable copy. Full viewport image, integrated layout, no picture frame, no texture-only paper background. The scene must have depth and believable everyday activity.
- Emotional target: optimistic, capable, neighborly, dignified. Avoid savior narratives, poverty spectacle, stock-photo poses and fake impact claims.
- Visual language: expressive architectural linework, translucent watercolor washes, lively natural cobalt/greens, brick red, warm ochre, dark near-black ink and a single burnt orange action accent; hand-painted underline under UJIMA. Exact palette and font family derived from actual art and tested contrast, not global Vibe defaults.
- Wordmark: bold editorial serif silhouette with subtle handmade character as depicted; no exact font identified in generated concept. Choose/verify a licensed real typeface, refine kerning and underline, no raster text. Headline is readable editorial serif; body can be restrained highly readable sans or serif. No generic SaaS header, pill grids, split hero or dashboard mockup above fold.
- Motion: optional slow atmospheric parallax/sky drift inspired by BARS; reduced-motion alternative; no motion-dependent understanding, no music/autoplay, no decorative loading gate.
- Original selected concept SHA-256: f86763f973ecbab58c7abee9642b79feda9778faf4c3234088f5b9a96ad578e7. Checked-in WebP is compressed reference only, not a production background. Generate a separate clean text-free artwork and mobile crop, preserve the composition. Never reuse watermarked stock paintings or BARS characters.

## First five seconds (draft)
- Brand: UJIMA
- H1: **AI help for starting and running a nonprofit.**
- Supporting sentence: **Groundwork gives you a free 7-day plan for fundraising, outreach or getting organized.**
- Primary CTA: **Get my free plan** → /groundwork (existing verified route)
- Under CTA: **No account needed.**
- Navigation: About → relevant existing section; Sign in → existing /login. Do not introduce dead links.
- No slogans, hype, "operating system", "agentic", "reimagine", "empower", or unsupported claims. Keep language ordinary and specific; present the plan as a draft, not funding eligibility or autonomous work completion. The public form produces a goal/capacity-based plan and is not a live grant database.
- If user prefers no AI in headline, alternate: "Help starting and running a nonprofit." Supporting line: "Ujima is an AI assistant. Start with Groundwork, a free 7-day plan." Test both before locking copy.

## Acceptance and delivery
1. Show each option for five seconds to at least five target nonprofit founders/staff unfamiliar with the brand, ask unaided: What is this? Who is it for? What can I do for free? Aim at least 4/5 answer all correctly. This is an acceptance target, not a claimed result.
2. Preserve one primary CTA without requiring login, desktop and mobile. At 375px, 390px, 768px, and 1440px, all text and action readable without overflow; mobile compose art and copy as one visual world, not cropped faces or overlapped type.
3. Build text as HTML, use semantic landmarks, keyboard focus, reduced motion, WCAG AA contrast, alt/ARIA treatment. No new backend, no new navigation dead ends. Avoid layout shift, optimize and preload only the hero image, responsive source dimensions.
4. Keep current landing page and Groundwork route functioning; all existing request-access, login and data flows unchanged. Reuse Vibe Engineering/ICM and existing product architecture.
5. Baseline CI, repo guard, tests and build; independent review, screenshots of mobile and desktop, functional CTA test and owner approval before merge/release. Verify exact production revision and preserve rollback to the current production deployment.

## References
- [BARS watercolor hero implementation](https://github.com/executiveusa/pauli-tars-demo-/blob/main/static/frontdoor.html)
- [BARS original hero artwork](https://github.com/executiveusa/pauli-tars-demo-/blob/main/static/bars-space-needle-watercolor.jpg)
- [Existing production Groundwork](https://ujima-ai.netlify.app/groundwork)

This lock governs visual direction only; the generated preview image does not approve copy, a public deployment, or financial/operational promises.
