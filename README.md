# TECHFIX — Repair Service Landing Page

A polished single-page website for a fictional computer repair service (Russian language), built as a portfolio project.

## Tech Stack

- HTML5 (semantic markup, single `index.html`)
- CSS3 (custom properties, grid/flexbox, no frameworks)
- Vanilla JavaScript (ES6+, no libraries)
- Vite (development server and production build only — the site itself has no dependencies)

## Project Structure

```
├── index.html          # Full page markup, all sections
├── css/
│   └── style.css       # Design system (CSS variables), layout, responsive rules
├── js/
│   └── script.js       # Navigation, scroll effects, form validation
├── public/
│   └── favicon.svg     # TECHFIX logo mark
└── package.json        # Vite only
```

## Sections

1. Sticky header with mobile menu
2. Hero with photo and CTAs
3. Services (6 cards)
4. Pricing (KZT, demonstration prices)
5. Why choose us (4 advantages)
6. How it works (4-step timeline)
7. About (labeled as a fictional service)
8. Testimonials (labeled as demonstration content)
9. Contacts (placeholders) + validated demo form
10. Footer

## Features

- Mobile navigation toggle (Escape / outside click closes it)
- Smooth scrolling with `scroll-padding` under the fixed header
- Sticky header state and active nav link highlighting on scroll
- Scroll reveal via `IntersectionObserver` (disabled for `prefers-reduced-motion`)
- Back-to-top button
- Client-side form validation: name, Kazakhstan-format phone, service, message, with inline error and demo success message (no backend — submissions are not delivered)

## Run Locally

```bash
npm install
npm run dev       # dev server with hot reload
npm run build     # production build in dist/
npm run preview   # preview the production build
```

Or open `index.html` directly in a browser — no build step is required since the site is plain HTML/CSS/JS.

## Before Real Deployment

- Replace phone, email, address, WhatsApp link, and working hours placeholders with real data
- Integrate the contact form with a backend (it currently only validates and shows a demo message)
- Replace demonstration testimonials with real customer reviews
- The "Privacy policy" footer link is a placeholder
