# 🎬 CineVault

**A Netflix-inspired movie streaming UI built with pure HTML, CSS, and JavaScript — no frameworks, no dependencies.**

🔗 **[Live Demo](https://tj-abel.github.io/CineVault/)**

---

## Overview

CineVault is a frontend demonstration of a modern movie streaming platform. It replicates the core UX patterns of services like Netflix — cinematic hero sections, horizontally scrollable content rows, genre filtering, and detailed movie modals — using only vanilla web technologies.

Built as a portfolio project to showcase frontend UI/UX skills, responsive design, and clean vanilla JS architecture.

---

## Features

- **Cinematic Hero Section** — Full-bleed featured title with rating, metadata, and action buttons
- **Scrollable Content Rows** — Trending, New Releases, Action & Adventure, and Top Rated sections with arrow navigation
- **Genre Filter** — Filter all cards across rows by genre (Action, Sci-Fi, Drama, Horror, Comedy, Thriller, Animation)
- **Live Search** — Real-time title search that dims non-matching cards instantly
- **Movie Detail Modal** — Expandable modal with cover image, synopsis, cast, genres, and rating; closes on overlay click or `Escape`
- **My List Toggle** — Add/remove titles with visual button state feedback
- **Toast Notifications** — Lightweight, auto-dismissing feedback messages
- **Spotlight Banner** — Mid-page promotional banner for featured originals
- **Responsive Layout** — Mobile-first design with hamburger nav and adaptive card grid
- **Scroll Animations** — IntersectionObserver-powered entrance animations for rows and banners
- **Sticky Navbar** — Background transition on scroll

---

## Tech Stack

| Layer      | Technology                  |
|------------|-----------------------------|
| Markup     | HTML5 (semantic)            |
| Styling    | CSS3 (custom properties, flexbox, grid) |
| Logic      | Vanilla JavaScript (ES6+)   |
| Fonts      | Google Fonts — Bebas Neue, Inter |
| Images     | Unsplash (via URL)          |
| Deployment | GitHub Pages                |

---

## Project Structure

```
CineVault/
├── index.html     # App shell, layout, and modal markup
├── styles.css     # All styling — layout, components, animations
└── app.js         # Movie data, DOM rendering, interactivity
```

---

## Getting Started

No build step or install needed. Just clone and open.

```bash
git clone https://github.com/tj-abel/CineVault.git
cd CineVault
# Open index.html in your browser
```

Or visit the **[live demo](https://tj-abel.github.io/CineVault/)** directly.


---

## Author

**Emmanuel Tijesunimi Abel (TJ)**  
Frontend Developer & AI Automation Specialist  
🌍 Nigeria

---

## License

This project is open source and available under the [MIT License](LICENSE).
