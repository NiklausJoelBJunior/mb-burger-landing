# M & B — Burger Landing Page

A single-viewport, fully responsive restaurant landing page built with **plain HTML, CSS, and JavaScript** — no frameworks, no build step, no dependencies.

**Live demo:** https://niklausjoelbjunior.github.io/mb-burger-landing/
**Preview:**

![M & B landing page preview](./Preview.png)

---

## Overview

M & B is a concept landing page for a fictional smash-burger brand. The brief: fit the entire hero experience inside one screen (`100vh` / `100vw`, no scroll), stick to a strict black-and-yellow palette, and make it feel intentional rather than templated.

This project was built to demonstrate core front-end fundamentals without leaning on a framework or component library — everything here is hand-written.

## Features

- **Single-viewport layout** — the whole hero fits in one screen on any device, with no vertical scroll
- **Fully responsive** — fluid type scaling with `clamp()`, a mobile nav with a hamburger dropdown, and layout that reflows cleanly from desktop down to small phones
- **Ambient animated background** — reusable inline SVG shapes (sesame seeds, greens, a bun) are scattered and drifted across the screen via JavaScript, with density that adjusts to screen size
- **Custom SVG components** — a rotating circular "stamp" badge built with `<textPath>`, and an infinite-loop ingredient ticker
- **Accessibility-aware** — respects `prefers-reduced-motion` (disables all animation), semantic markup, visible focus states
- **Zero dependencies** — no build tools, no npm packages; open `index.html` and it runs

## Tech Stack

- HTML5 (semantic markup)
- CSS3 (custom properties, `clamp()`, flexbox, keyframe animation, media queries)
- Vanilla JavaScript (DOM generation, `matchMedia`, debounced resize handling)

## Design Notes

- **Palette:** strictly black and yellow, no other hues — including the "greens" background element, which is rendered in yellow tones to stay on-brand rather than defaulting to green
- **Type:** Anton for display headlines, Sora for body copy
- **Signature element:** a slowly rotating circular badge inspired by a food-stamp/seal, reinforcing the "handcrafted" brand message

## Getting Started

No build step required.

```bash
git clone https://github.com/NiklausJoelBJunior/mb-burger-landing.git
cd mb-burger-landing
# open index.html directly, or serve it locally:
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project Structure

```
mb-burger-landing/
├── index.html      # markup, SVG symbol defs, content
├── style.css        # design tokens, layout, responsive rules, animation
├── script.js         # floating background generation, mobile nav toggle
└── assets/           # images (hero photo, favicon)
```

## What This Project Demonstrates

- Building pixel-accurate, responsive layouts without a CSS framework
- Writing and animating inline SVG from scratch
- Thinking in design tokens (CSS custom properties) rather than magic numbers
- Accessibility defaults: reduced-motion support, semantic structure, keyboard-navigable nav
- Clean, dependency-free vanilla JS for DOM generation and interaction

## Author

Niklaus Joel B Jr · niklausjoelbjr@gmailcom
