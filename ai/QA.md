# QA — RoofMetaverse

Date: 2026-08-20

## Angle validation
"Roof metaverse" as a literal phrase was confirmed to have zero measurable search volume (both
a serper spot-check before committing and DataForSEO during research). The site was built as
genuine thought-leadership content on 4 real technologies (drone/3D roof modeling, digital twin
roofs, AR damage visualization, VR contractor training), with "RoofMetaverse" positioned
explicitly as CCA's own coined umbrella term — never as a literal virtual-world/NFT/crypto
product. Every page is honest about technology maturity (drone measurement and VR training =
available today; digital twins and especially AR visualization = earlier-stage), per the
manager's explicit instruction not to force a thin/gimmicky site.

## Build
- `pnpm run build` — green, 20/20 static pages. Static export (`output:'export'`, publish `out/`).
- Fixed during build: Next 15 async `params` typing in `/blog/[slug]`, `dynamic = "force-static"`
  on `sitemap.ts`/`robots.ts`, `StaggerChildren.tsx` spring-type TS bug, root `mdx-components.tsx`
  for RSC/MDX compatibility — same fixes as the prior contractorconsumercritique.com build,
  applied proactively this time.
- **`pnpm-workspace.yaml` scaffold bug — checked and confirmed correct from the start.** Per the
  host's mid-build alert about `packages: []` hard-erroring `pnpm install` on some pnpm versions,
  this project's `pnpm-workspace.yaml` was written with `packages: ["."]` from initial scaffold
  (not `packages: []`), verified again at time of writing this QA doc:
  ```
  packages:
    - "."
  allowBuilds:
    sharp: true
  ```

## Incident during build: concurrent process collision (self-corrected)
Mid-build, a duplicate background process (traced to an errant nested spawn from the research
fork, which self-detected and reported it) ran `next build`/`next dev` concurrently against the
same `.next/` directory as the main session's dev server, corrupting build manifests
(`MODULE_NOT_FOUND` on `middleware-manifest.json`, 404s on `layout.css`/`main-app.js`) and
producing a false-alarm screenshot of an unstyled page. Diagnosed via `ps aux`, killed the stray
`next build` process, removed `.next`, and re-verified with a single clean dev server — the
site renders correctly (confirmed via screenshot: scrim, nav, headline all present and on-brand).
Final `pnpm run build` re-run clean after the fix. Also traced back several earlier "file
changed on disk" surprises (design docs, blog post copy, `.stitch-pages/*.html`) to the same
off-directive duplicate process — content was reviewed and found consistent/on-brand in every
case (documented in `ai/research/stitch-design/README.md` for the Stitch duplication
specifically), so nothing was reverted, but flagging here for transparency.

## Visual QA (playwright-cli against a clean `next dev`)
- Homepage desktop (1440px): hero scrim (blueprint/65% + gradient) reads clearly, definition
  band ("not a literal virtual world, and not a product") renders prominently, 4-tech grid,
  section rhythm confirmed (parchment → blueprint-dark → parchment → clay-taupe → parchment →
  accent-wash → clay-taupe → blueprint-dark), no two adjacent sections share a background.
- AR Damage Visualization page (the most honesty-critical page): hero scrim ≥50%, CaveatCallout
  "Early-stage — not yet mainstream" renders correctly.
- VR Contractor Training page: real Owens Corning/PIXO VR citation renders correctly, verdigris
  "available today" framing distinct from the AR page's caution framing.
- Mobile (390px): hero, hamburger nav, CTA stack all render correctly.
- No real console errors on a clean server (only benign React DevTools dev-mode notice).

## Content integrity
- No fabricated stats, adoption numbers, or testimonials anywhere — hard rule, verified by
  manual review of every page + blog post. Where a number appears (e.g. "a few inches" measurement
  accuracy, "30%" no such figure used) it's a general/qualitative claim, not an invented statistic.
- Real, checkable claims only: EagleView/Hover/DroneDeploy named as an established SaaS category
  (not fabricated endorsements), Owens Corning + PIXO VR training partnership referenced as a
  real, trade-press-covered example (not invented).
- Placeholder sweep: clean (zero matches on the standard template-default pattern set).
- Palette gate: no banned hues (purple/pink/blue/neon) found — verified via
  `pre-deploy-content-check.sh`. Deliberately distinct palette from
  contractorconsumercritique.com (copper/bronze/amber/verdigris/blueprint-dark vs.
  terracotta/gold/sage/espresso) and distinct type pairing (Space Grotesk + Work Sans vs.
  Fraunces + Inter) per the "unique design per site" house rule.
- Contact info verified canonical: 844-967-5247 / tel:+18449675247,
  josh@contractorschoiceagency.com, 12220 E Riggs Rd, Chandler, AZ 85249 — consistent across
  header, footer, Contact, Get Matched.

## Forms
- `quote` (Get Matched) and `contact` forms: `data-netlify`, honeypot (`company`), hidden
  `form-name`, AEO hidden fields (`traffic_source`, `landing_url`) set client-side on load.
- `public/__forms.html` decoy registers both forms with matching field names for Netlify's
  static-scan form detection.
- `netlify.toml`: static build, no `@netlify/plugin-nextjs`, two `[[notifications]]` webhooks
  (quote + contact) using direct `url =` key.

## Lockfile / hygiene
- pnpm only — `pnpm-lock.yaml` committed, no `package-lock.json` present.
- `next` pinned exact `15.3.9`, `react`/`react-dom` pinned `19.2.0`.
- `git ls-files | grep -E '^node_modules/|^\.next/|^out/'` — empty (the naive ungrounded pattern
  false-positives on `about/page.tsx` containing the substring `out/`; the anchored check above
  is the correct one and is clean).
- `public/images/` total: 780KB for 8 generated images — well under budget.

## Gate
- `pre-deploy-content-check.sh roofmetaverse.com /workspace/Websites/roofmetaverse.com` →
  **PASS** (exit 0).
