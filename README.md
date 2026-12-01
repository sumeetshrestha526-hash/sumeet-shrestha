# Nepal Interior Architecture & Site Execution Portfolio

A clean, bilingual (`EN` / `नेपाली`) portfolio website built with React, TypeScript, Vite, and Tailwind CSS — structured so you can edit your details, photos, and projects directly on GitHub and publish automatically via **GitHub Pages**.

## How to Edit Your Portfolio on GitHub

You only need to edit **one file** for almost all content updates:

- **`src/data/portfolioData.ts`**
  1. **Your Name, Phone, Email & Address**: Update `STUDIO_PROFILE`.
  2. **Headings, Bio & Capabilities**: Update `UI_COPY` (supports both English `en` and Nepali `ne`).
  3. **Projects**: Add, edit, or reorder entries inside `PORTFOLIO_PROJECTS`.

### Replacing Photos
1. Upload your `.jpg`, `.png`, or `.webp` images into **`src/assets/images/`**.
2. Import them at the top of **`src/data/portfolioData.ts`** and assign them to `heroImage`, `portraitImage`, `imageUrl`, `beforeImageUrl`, or `afterImageUrl`.

### SEO & Page Title
- Update `<title>` and `<meta>` tags in **`index.html`**.

## Publishing Free on GitHub Pages

This repository includes `.github/workflows/deploy.yml` and relative asset paths (`base: './'` in `vite.config.ts`) so it works on both custom domains and `https://<username>.github.io/<repo-name>/`.

1. Push this repository to GitHub on the `main` branch.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Every commit you make on GitHub to `main` will automatically build and publish your updated site.

## Local Development

```bash
npm install
npm run dev
```
