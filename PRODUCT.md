# Product

## Register

brand

## Users

Employers, clients, and collaborators landing on Zeyad's GitHub profile (github.com/zoasr), in GitHub's light or dark scheme, on desktop or mobile. They arrive cold, stay seconds, and decide whether to click a project, a demo, or a contact link.

## Product Purpose

This repository is the profile README itself: a quiet, factual shelf of selected work and links for hire. It exists so a visitor can grasp what Zeyad builds (web apps, npm packages, desktop tools, p5 sketches) and reach the right project or contact in one glance. Success is a click on a project/link, or a hire/contact follow-up, not time-on-page. Every number shown (contributions, npm downloads) is real, fetched data, never decoration.

## Brand Personality

Quiet, mechanical, warm. One sentence per project, one fact per row, no marketing copy. The single expressive gesture is the contribution spiral in the header; everything else stays out of the way.

## Anti-references

- Card grids, chips, badges, and SaaS hero-metric templates (big number, small label, gradient accent).
- Generic portfolio templates and stock "developer portfolio" chrome.
- Invented stats or stock imagery: the record is the picture.

## Design Principles

1. **Record, not advertisement**: real fetched numbers only; the profile is a file view, not a pitch.
2. **One line per project**: index, name, one sentence, one fact; space between rows is the separator, no cards or rules.
3. **Links are the job**: hero links and project links are the primary action; hierarchy serves reaching them fast.
4. **One signature, restrained everything else**: the navy contribution spiral carries expression; rows, type, and spacing stay quiet.
5. **Legible in both schemes, motion optional**: light and dark variants ship together, alt text carries the content, reduced-motion disables animation from an already-visible default.

## Accessibility & Inclusion

- Banner alt text in `README.md` carries content to screen readers (the SVG `foreignObject` content is not reliably read).
- `prefers-reduced-motion` disables all animation in `preflight/_preflight.scss`; content is visible before any animation runs.
- Body text targets WCAG contrast (≥4.5:1) in both light and dark token sets in `src/style.ts`.
- No information conveyed by color alone: every row pairs name, description, and fact in text.
