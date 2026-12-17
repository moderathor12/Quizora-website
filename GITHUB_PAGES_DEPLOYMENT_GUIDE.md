# GitHub Pages Deployment Guide — Quizora Official Website

**Target Repository:** `https://github.com/moderathor12/Quizora-website`  
**Production URL:** `https://moderathor12.github.io/Quizora-website/`

---

## 1. Initial Repository Setup & Enabling GitHub Pages

Because this local folder is not yet linked to Git, run the following commands from `c:\Users\gulnar\Downloads\Quizora vebsayt`:

```bash
git init
git branch -M main
git add .
git commit -m "feat: initial Quizora official website for GitHub Pages"
git remote add origin https://github.com/moderathor12/Quizora-website.git
git push -u origin main
```

Then enable GitHub Pages in the repository settings:
1. Open **Repository → Settings → Pages** on GitHub.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.

---

## 2. How Automatic Deployment Works

The workflow in `.github/workflows/deploy.yml`:
1. Triggers automatically on every `push` to `main`.
2. Checks out the repository (`actions/checkout@v4`) and sets up Node.js 22 (`actions/setup-node@v4` with `npm` cache).
3. Installs dependencies cleanly via `npm ci`.
4. Configures GitHub Pages metadata (`actions/configure-pages@v5`).
5. Runs `npx astro check` and `npm run build` with `ASTRO_SITE` and `ASTRO_BASE` set from `configure-pages`.
6. Uploads `dist/` (`actions/upload-pages-artifact@v3`) and deploys (`actions/deploy-pages@v4`).

---

## 3. Manual Deployment

To trigger a build and deployment without pushing a new commit:
1. Go to **Repository → Actions → Deploy Quizora Website to GitHub Pages**.
2. Click **Run workflow** → select `main` → **Run workflow**.

---

## 4. Inspecting Failed Actions Runs

1. Open **Repository → Actions** and click the failed workflow run.
2. Expand the `build` or `deploy` job to inspect logs:
   - **`npm ci` failure**: Ensure `package-lock.json` is committed and up to date with `package.json`.
   - **`npx astro check` failure**: Fix any TypeScript or Astro template errors before pushing.
   - **Permissions error on `deploy`**: Confirm **Settings → Pages → Source** is set to **GitHub Actions** and workflow permissions allow `pages: write` and `id-token: write`.

---

## 5. Updating the Website

1. Edit pages or components locally in `src/`.
2. Verify locally with:
   ```bash
   npx astro check
   npm run build
   npm run preview
   ```
   (Preview serves the site at `http://localhost:4321/Quizora-website/`.)
3. Commit and push to `main` — GitHub Actions will automatically rebuild and publish.

---

## 6. Configuring a Custom Domain Later (Optional)

Do **not** activate a custom domain until you own one and configure DNS:
1. Add a `public/CNAME` file containing only your domain (e.g., `quizora.example.com`).
2. Configure your DNS `CNAME` (or `A` records for an apex domain) to point to `moderathor12.github.io`.
3. Add the domain in **Settings → Pages → Custom domain** and enable **Enforce HTTPS**.
4. Because `.github/workflows/deploy.yml` reads `ASTRO_SITE` and `ASTRO_BASE` from `actions/configure-pages@v5`, GitHub Pages will automatically pass your custom domain origin and `/` base path during the next build.

---

## 7. Troubleshooting Asset Paths & 404 Errors

- **404 on internal links or `favicon.svg`**: Ensure all internal links use `withBase('route')` from `src/utils/paths.ts` rather than hardcoded `/route` strings.
- **404 on direct refresh of `/Quizora-website/studio/`**: Astro builds each route into its own directory (`dist/studio/index.html`), so direct loads and refreshes work natively on GitHub Pages without SPA fallback hacks.
- **Wrong `Sitemap:` URL in `robots.txt`**: `src/pages/robots.txt.ts` generates `dist/robots.txt` dynamically using `site` and `base`; verify `ASTRO_SITE` and `ASTRO_BASE` in the build step logs.
