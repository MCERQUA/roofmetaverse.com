# Stitch Design Generation — RoofMetaverse

## Note on process (transparency)
Two Stitch generation passes happened against this project during the build: one by the main
build session (project `projects/15987194900200362580`) and one, inherited-context but off-
directive, by the research fork (project `projects/12757080339429343436`) — the fork was
briefed on research only but also re-ran Phase 4 design + Stitch generation before self-
correcting (see its own completion report). Both passes used the SAME validated brand system
(copper/bronze/amber/verdigris/blueprint-dark, Space Grotesk + Work Sans, "Blueprint-to-Model"
motif) because the fork inherited the main session's design decisions. The fork's later
generation wrote to the same `.stitch-pages/*.html` filenames, so **the files currently on disk
are from project `12757080339429343436`** (verified via screenshots below — on-brand, complete,
higher section-count than the first pass). Both project IDs are real, both are preserved here
for reference; the current `.stitch-pages/*.html` + `screenshots/*.png` are the ones actually
used as the build's visual reference.

## Screens generated (real Stitch API output, verified via response parsing per skill's #1 rule)
1. **Home** — `.stitch-pages/home.html` + `screenshots/home.png`. Hero (drone/roof photo +
   overlay), definition band, 4-technology grid, "Why It Matters for Insurance", "Real vs.
   Hype", how-matching-works, FAQ, footer.
2. **Drone & 3D Roof Modeling** — `.stitch-pages/drone-and-3d-roof-modeling.html` +
   `screenshots/drone-3d.png`. Hero, intro, "Anatomy of a Scan" steps, "The Digital Ecosystem"
   cross-links, FAQ/footer.
3. **Digital Twin Roofs** — `.stitch-pages/digital-twin-roofs.html` +
   `screenshots/digital-twin.png`. Hero, "Beyond the Static Scan" intro, "Anatomy of a Twin"
   4-card grid (Persistent Record / Dynamic Updates / Material & Warranty Links / Lifetime
   Reference).

All three confirmed on-brand via screenshot review: copper/amber/parchment/blueprint-dark
palette, zero purple/pink/blue/neon, Space Grotesk headline type, section-rhythm respected.

## Use in build
Stitch output is the AUTHORITATIVE visual/style reference (palette, type pairing, motif,
section-rhythm, imagery direction) for every hand-built Next.js page. The exact hex values are
wired directly into `globals.css` / `tailwind.config.ts` / React components. Pages beyond the 3
generated (AR Damage Visualization, VR Contractor Training, Get Matched, About, Contact, blog,
legal) follow the SAME design system by construction, per `ai/design/component-plan.md` +
`ai/design/page-wireframes.md`.
