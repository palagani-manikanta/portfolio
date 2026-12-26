# 🌐 P. Manikanta — Personal Portfolio

## 📌 Project Overview

My personal portfolio site, built as a single self-contained HTML/CSS/JS page. It showcases my profile, ML projects, active research, and skills, with a live interactive terminal and a canvas-based background that reacts to scroll and theme.

The goal is to present my work professionally and build an online presence for internship and entry-level data science opportunities.

## 🚀 Features

- Full light/dark theme support (follows system preference, with a manual toggle)
- Animated canvas background (a drifting embedding-field visualization) that re-tints on theme change
- Sections: About, Projects, Research, an interactive Terminal you can type commands into, Skills, Contact
- Live GitHub stats (stars, last push) pulled per-project via the GitHub API
- Scroll-triggered reveal animations, respecting `prefers-reduced-motion`

## 🛠️ Technologies Used

- HTML5, CSS3 (custom properties, no framework)
- Vanilla JavaScript (canvas rendering, IntersectionObserver, GitHub API fetches)
- Google Fonts (Archivo, Instrument Sans, JetBrains Mono)

## 💻 Run Locally

No build step. Clone the repo and open `index.html` in a browser, or serve it:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## ✅ Checks

A GitHub Actions workflow (`.github/workflows/html-check.yml`) runs [html-validate](https://html-validate.org/) on `index.html` for every push and pull request. Run it locally with:

```bash
npx html-validate@8 index.html
```

Rules are set in `.htmlvalidate.json`. Three style-only rules (doctype case, inline styles, `<input/>` syntax) are turned off.

Two browser checks live in `tests/` (they need `npm install --no-save playwright` and `npx playwright install chromium`):

- `node tests/scrollspy-check.js`: the nav highlights Contact when scrolled to the bottom.
- `node tests/churn-metric-check.js`: the churn recall on the project card and in the terminal `projects` command are the same number. That number should match the results table in the customer-churn-prediction README.

## 🌍 Live Demo

https://palagani-manikanta.github.io/portfolio/

## 📬 Contact

- 📧 Email: palaganimanikanta9@gmail.com
- 💻 GitHub: https://github.com/palagani-manikanta
- 🔗 LinkedIn: https://linkedin.com/in/manikanta-palagani
