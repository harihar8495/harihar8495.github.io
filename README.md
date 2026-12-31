# Hariharan — Portfolio Website

Personal portfolio for **Hariharan T** — Web Developer & SEO Specialist based in Coimbatore, India.

🌐 **Live site:** [harihar8495.github.io](https://www.hariswebdevelopment.com)

---

## Pages

| File | URL |
|------|-----|
| `index.html` | `harihar8495.github.io/` |
| `portfolio/index.html` | `harihar8495.github.io/portfolio/` |

## Folder Structure

```
harihar8495.github.io/
├── index.html           ← Home page
├── portfolio/
│   └── index.html       ← Portfolio page
├── images/
│   ├── drpals.avif
│   ├── explicit-finance.avif
│   ├── labxcite.avif
│   └── wployalty.avif
├── .nojekyll            ← Disables Jekyll processing
└── README.md
```

## Adding or updating a project

1. Save the screenshot in `images/` (about 1500 x 1125).
2. Open `projects.js`, copy one `{ ... }` block (keep the commas between blocks) and edit it.
3. Set `"featured": true` to show it on the home page.
4. Commit and push. Both pages update.

## Deploying to GitHub Pages

1. Create a repo named **exactly** `harihar8495.github.io` on GitHub
2. Push all files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/harihar8495/harihar8495.github.io.git
   git push -u origin main
   ```
3. Go to **Settings → Pages → Source → Deploy from branch → main / (root)**
4. Site goes live at `https://www.hariswebdevelopment.com` within ~60 seconds

## Tech

- Pure HTML, CSS, JavaScript — no frameworks
- Google Fonts only (Syne, DM Mono, Cabinet Grotesk)
- WCAG AA accessible (contrast ratios 4.5:1+, skip link, focus styles)
- Mobile responsive with hamburger menu
