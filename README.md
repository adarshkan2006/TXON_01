# TXON_01 — Responsive Personal Portfolio & Landing Page

**TXON Web Development Internship — Week 01, Task 01**  
A standalone, static personal developer portfolio and landing page built for **Adarsh Sanoj Kanoujia** using clean HTML5, CSS3, and Vanilla JavaScript.

---

## Tech Stack
- **HTML5** — Semantic single-page structure (`index.html`)
- **CSS3** — Dark developer theme (`#0d1117`, `#161b22`, `#ff6b00`, `#00c853`), CSS Grid/Flexbox, glassmorphism, 3D card hover transitions, and `100dvh` scroll snapping (`style.css`)
- **Vanilla JavaScript** — Dynamic time-based greeting, floating ember particle canvas, IntersectionObserver scroll animations, keyboard section navigation, photo lightbox modal, and client-side contact form validation (`main.js`)
- **Bootstrap Icons CDN** — Lightweight UI and social icons

---

## Key Features
- **Full-Screen Scroll Snapping & Keyboard Navigation:** Smooth `100dvh` section snapping with `ArrowUp`/`ArrowDown` and active navbar link highlighting.
- **Dynamic Hero Section:** Time-based greeting (`Good Morning`, `Good Afternoon`, or `Good Evening`), 2-column layout with clickable profile photo modal (`assets/adarsh.png`), resume link, and a 3-column quick-stats bar.
- **Interactive UI Sections:**
  - **Education & Languages:** Academic history and language proficiency pills.
  - **Skills:** Translucent glass tiles with distinct color themes per category.
  - **Projects:** 3D elevated project cards linking to live deployments and GitHub repositories.
  - **Experience & Certifications:** Clean gradient-highlighted cards.
  - **Offline Contact Form:** Pure client-side JavaScript validation for empty fields and email regex format, with instant status feedback.
- **Responsive Design:** Adapts cleanly across desktop monitors, tablets, and mobile screens with a collapsible hamburger menu.

---

## Folder Structure
```text
TXON_01/
├── assets/
│   └── adarsh.png
├── index.html
├── style.css
├── main.js
└── README.md
```

---

## How to Run Locally
No backend, Node.js installation, or build step is required.

1. **Direct Browser Open:** Double-click `index.html` to open it directly in any modern browser.
2. **Using VS Code Live Server (Recommended):**
   - Open the `TXON_01` folder in VS Code.
   - Right-click `index.html` and select **Open with Live Server**.
3. **Static Hosting:** Upload the `TXON_01` folder directly to **GitHub Pages**, **Netlify**, or **Vercel**.
