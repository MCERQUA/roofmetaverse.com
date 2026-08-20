# Animation Plan

- **Lenis** smooth scroll site-wide.
- **Scroll-reveal**: fade+rise (24px, 0.5s ease-out) on every section entering viewport, staggered children (80ms).
- **"Resolve" motif animation**: wireframe/scan-line icon strokes draw in (stroke-dashoffset) then a solid fill fades in — reinforces the blueprint-to-model concept on TechCard icons.
- **StatCounter**: reserved for real sourced numbers only — none exist yet, so unused at launch rather than fabricated.
- **Card hover-lift**: TechCard/ResourceCard/BlogCard lift 4px + soft shadow, cursor-pointer.
- **Sticky nav**: shrinks/adds blur+shadow after 80px scroll.
- **Mobile sticky CTA bar**: slides up after 200px scroll.
- **FAQ accordion**: height auto-animate + chevron rotate.
- Respect `prefers-reduced-motion` — opacity-only fallback.
