# Ember & Oak — Responsive Restaurant Website

A fully responsive, modern restaurant website built with plain **HTML5, CSS3, and vanilla JavaScript** — no frameworks or build tools required.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and content for all sections |
| `style.css` | Base styles, design tokens, layout (Flexbox + CSS Grid), animations |
| `responsive.css` | All `@media` queries for tablet, mobile, and small-phone breakpoints |
| `script.js` | Hamburger menu, scroll effects, scroll-reveal animations, form validation |
| `README.md` | This file |

## How to run it

No build step needed. Just open `index.html` in any modern browser, or serve the folder locally:

```bash
# Option 1 — just double-click index.html

# Option 2 — quick local server (optional)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Sections included

1. **Home (Hero)** — full-height intro with headline, sub-copy, and two calls to action
2. **About** — asymmetric image + copy layout with stats
3. **Menu / Services** — 4-card CSS Grid of menu categories with hover effects
4. **Gallery** — horizontally scrolling, snap-aligned image strip
5. **Testimonials** — 3-column staggered quote cards
6. **Contact Form** — reservation form with live client-side validation
7. **Footer** — sitemap links, contact info, social row

## Responsive behavior

- **Desktop (>1024px):** full multi-column grid layout, horizontal nav bar
- **Tablet (768–1024px):** grids collapse to 2 columns, about/contact stack to 1 column
- **Mobile (≤768px):** hamburger menu with a sliding side panel, all grids stack to 1 column, gallery becomes a swipeable strip
- **Small phones (≤420px):** tighter type scale and spacing

Breakpoints live entirely in `responsive.css`, layered on top of the base styles in `style.css`.

## Layout techniques

- **Flexbox** — navbar, hero content, buttons, footer link columns, form fields
- **CSS Grid** — menu cards, testimonial cards, about section, contact section, footer columns

## Animations & interactions

- Smooth scrolling to in-page anchors (`scroll-behavior: smooth`, respects `prefers-reduced-motion`)
- Header background/shadow transition on scroll
- Animated hamburger icon → sliding mobile nav panel with backdrop
- Scroll-triggered reveal animations (`IntersectionObserver`) on cards and section titles
- Hover effects: card lift + image zoom on menu/gallery/testimonial cards, button fill-sweep animation, footer link nudge
- Scrollspy: nav link underline follows the section currently in view
- Rising ember particles in the hero background
- "Back to top" button that fades in after scrolling

## Contact form

Client-side only (no backend wired up). On submit it validates name, email, date, and guest count, shows inline error messages, and displays a confirmation message on success. To connect it to a real backend, replace the `fetch`-free logic inside the `submit` handler in `script.js` with an API call (e.g. `fetch('/api/reservations', { method: 'POST', body: ... })`).

## Customizing

- **Colors, fonts, spacing:** all defined as CSS custom properties at the top of `style.css` (`:root`)
- **Images:** currently pulled from Unsplash via URL for demo purposes — swap the `src`/`background-image` URLs for your own restaurant's photos
- **Copy:** all text lives directly in `index.html`, organized by section with HTML comments marking each one
