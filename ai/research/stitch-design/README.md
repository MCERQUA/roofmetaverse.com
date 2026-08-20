# Stitch Design Generation — RoofMetaverse

Stitch project: `projects/12757080339429343436`
Model: `GEMINI_3_PRO`, deviceType `DESKTOP`, no explicit designSystem attached (palette/type/
motif specified verbatim in every prompt for cross-page consistency, per stitch-auto-brief.md
hard rule maximizing section depth).

## Screens generated (real Stitch API output, verified via response parsing per skill's #1 rule)
1. **Home** — `.stitch-pages/home.html` + `screenshots/home.png`. 7 of 8 prompted sections
   returned. Copper/amber/parchment palette, Space Grotesk headlines came through correctly.
2. **Drone & 3D Roof Modeling** — `.stitch-pages/drone-and-3d-roof-modeling.html` +
   `screenshots/drone-3d.png`. Full section set incl. honest "anatomy of a scan" steps and
   accuracy/limitations band.
3. **Digital Twin Roofs** — `.stitch-pages/digital-twin-roofs.html` +
   `screenshots/digital-twin.png`. Full section set, clean distinction of "twin vs static scan."

All 3 generations succeeded on first attempt (no retries needed this time).

## Angle guardrail baked into every prompt
Explicit instruction in every Stitch prompt: NOT a literal virtual-world/crypto/NFT product —
genuine tech-journalism framing, warm earth-tone palette even though the subject is
"tech"/visualization (deliberately resisting neon-blue/VR-headset visual cliché per house
style and Josh's explicit instruction).

## Use in build
Stitch output is the authoritative visual/style reference (palette, type pairing, motif,
section-rhythm) for every hand-built Next.js page. AR Damage Visualization and VR Contractor
Training pages (not separately Stitch-generated — 3-page mandatory minimum met) follow the same
system by construction, per design-brief.md + page-wireframes.md.
