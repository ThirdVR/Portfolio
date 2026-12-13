# Franniel III J. Santos — Portfolio Website

A fast, zero-dependency personal portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. Designed to highlight Applied AI, Agentic AI Evaluation (NDA-safe), and Software/Data Engineering work.

## Features
- Light and dark mode with automatic system preference detection
- Interactive **BOTANIQ** capstone visual gallery (8 slides + research poster) with fullscreen lightbox viewer and Google Drive video preview link
- Interactive project category filters (`All`, `Applied AI`, `Agentic Eval & QA`, `Data & Leadership`)
- Expandable technical case-study modals with NDA-safe evaluation workflow diagram
- One-click email/phone copy actions and print-ready **Save as PDF** layout
- Mobile-responsive navigation and keyboard accessibility (`Esc`, `←`, `→`)

## Files to Upload When Deploying
Upload these files/folders to GitHub Pages or Vercel:
- `index.html`
- `styles.css`
- `script.js`
- `assets/` *(contains the web-optimized BOTANIQ visuals; you do **not** need to upload the heavier raw `D.1 Thesis Promotional Deck/` folder)*

## Preview Locally
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

## Free Deployment Options

### Option 1: GitHub Pages (Free)
1. Create a public GitHub repository (e.g., `portfolio` or `<your-username>.github.io`).
2. Upload `index.html`, `styles.css`, and `script.js` to the repository root.
3. Go to **Settings → Pages → Build and deployment**, set Source to **Deploy from a branch** (`main` / `/ (root)`), and save.
4. Your site will be live within ~1 minute.

### Option 2: Vercel (Free)
1. Push this folder to a GitHub repository (or install Vercel CLI and run `vercel` inside this folder).
2. Import the repository at `vercel.com/new` (Framework Preset: **Other**, no build command needed).
3. Click **Deploy** to get an instant `.vercel.app` URL.
