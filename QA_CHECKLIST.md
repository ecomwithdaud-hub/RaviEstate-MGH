# QA Checklist

## Breakpoints
- [ ] `360px` mobile — no horizontal overflow, sticky bottom bar visible
- [ ] `390px` mobile — Hero, cards, and sticky bottom bar aligned
- [ ] `768px` tablet — 2-column grids balanced
- [ ] `1280px` desktop — full navigation, parallax hero, max-w-6xl/7xl framing

## RTL & Language Toggle
- [ ] Switching to `اردو` sets `dir="rtl"` and `lang="ur"` on `<html>`
- [ ] Noto Nastaliq Urdu font renders cleanly with proper line height

## Accessibility & Motion
- [ ] Keyboard navigation works for Gallery Lightbox (`Escape`, `ArrowLeft`, `ArrowRight`)
- [ ] Keyboard navigation works for FAQ Accordion
- [ ] `prefers-reduced-motion: reduce` disables parallax & Lenis smooth wheel

## Lighthouse Targets (Post-Asset Integration)
- [ ] Mobile Performance >= 90
- [ ] Accessibility >= 90
- [ ] SEO >= 90
- [ ] Zero broken links or 404 assets
