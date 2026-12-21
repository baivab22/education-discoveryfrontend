# CollegePaila design system

## Product and visual direction

CollegePaila is an education discovery directory for students in Nepal. Prioritize quick search, clear comparison, verified college identity, useful program details, and direct next steps. Use a bright editorial directory layout with warm paper surfaces, forest green actions, and restrained marigold accents. Keep the interface distinctive through its Nepal education context, confident typography, clear section labels, and disciplined card layouts.

## Existing design tokens

Use the tokens in `src/app/globals.css` and Tailwind configuration rather than adding a parallel palette. The core colors are paper, sand, ink, line, forest green/brand, teal, ochre, and marigold. The established typeface is Poppins. Use the existing `u-container`, `eyebrow`, `display-title`, button, and shadow utilities.

## Directory pages

- Keep search and filters close to the page heading and make the active filter state obvious.
- Present colleges as consistent cards with an image, institution logo, type, verification state, location, university, a few program chips, and one clear primary action.
- Make card heights consistent in grids; let long names wrap to two lines and truncate secondary metadata safely.
- Detail pages should lead with college identity and key facts, followed by a persistent section navigation and readable content sections.
- Preserve a clear page hierarchy and visible keyboard focus. Use meaningful labels for icon buttons and maintain comfortable touch targets.

## Advertising and responsive layout

- Keep homepage partner banners in a dedicated strip above content on compact screens.
- At wide desktop sizes, place additional partner banners in fixed-width left and right rails. Never insert banners between homepage content sections.
- Keep images uncropped when their text or artwork is part of the banner design.
- Collapse rails and dense grids before they cause horizontal scrolling. Keep page content in source order for keyboard and screen reader users.

## Interaction

- Use short, restrained transitions and visible focus states.
- Use Lucide icons consistently; do not use emoji as interface icons.
- Keep navigation labels familiar and group less common destinations under a clear secondary menu.
- Respect reduced-motion preferences and avoid hover effects that change layout.
