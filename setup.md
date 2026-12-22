# INNOVIX — Publishing & Deployment Guide

This site is a static **React + Vite + TypeScript + Tailwind CSS** application. It has **no required API keys, backend server, or database**, so you can publish it directly or host it on any static web platform in minutes.

---

## Option 1: Publish Directly from Google AI Studio (Fastest)

1. Click the **Publish** button in the top bar.
2. Confirm the deployment details and publish to generate a live public URL.
3. No extra environment variables are required.

---

## Option 2: Export to GitHub & Deploy to Vercel, Netlify, or Cloudflare Pages

1. Connect or push this project to a GitHub repository using the **GitHub** option in the workspace toolbar.
2. Import that repository into your preferred host:

### Vercel
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** None required

### Netlify
- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- **Environment Variables:** None required

### Cloudflare Pages
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Build Output Directory:** `dist`
- **Environment Variables:** None required

### GitHub Pages
1. In `vite.config.ts`, set `base: '/<your-repo-name>/'` (only needed if deploying to a repository subpath instead of a custom domain).
2. Run `npm run build` and deploy the generated `dist/` folder via GitHub Actions.

---

## Option 3: Build & Self-Host on Any Web Server (Nginx / Caddy / VPS)

```bash
# 1. Install dependencies
npm install

# 2. Run unit tests and TypeScript check
npx --yes tsx --test src/utils/billing.test.ts
npm run lint

# 3. Create the production bundle
npm run build

# 4. (Optional) Preview the built app locally
npm run preview
```

Upload the contents of the generated **`dist/`** folder to your web server root (for example `/var/www/innovix`) and serve `index.html` as the entry point.

---

## Pre-Launch Checklist

- **Contact Email:** All **Email Us** links point to `mailto:2300560100197@bbdniit.ac.in?subject=enquiry%20for%20billing%20software`. To change it later, update `EMAIL_HREF` and `EMAIL_ADDRESS` in `src/utils/billing.ts`.
- **Page Title & Social Preview:** Review `<title>`, `<meta name="description">`, and OpenGraph tags in `index.html`.
- **Custom Domain:** After publishing on Vercel, Netlify, Cloudflare Pages, or your server, attach your custom domain (e.g., `innovix.in`) and enable HTTPS (SSL/TLS is automatic on most hosts).
- **Zero External Assets:** All visuals, 3D layers, icons, and charts are bundled inline, so there are no external image CDNs or font requests that could fail after deployment.
