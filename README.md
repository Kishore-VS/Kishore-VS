# Kishore V S — Engineering Portfolio

Personal engineering portfolio for **Kishore V S** (Electronics & Communication Engineering — RF & Antenna Systems, Radar Control, and Embedded Hardware), configured for static export (`output: "export"`) and automated **GitHub Pages** deployment.

## Architecture

- `app/page.tsx` — Homepage assembling all portfolio sections.
- `app/projects/[slug]/page.tsx` — Static-exported project engineering dossiers with interactive schematics and animated CAD wire drawings.
- `components/ProjectWireframes.tsx` — Topic-specific animated SVG wire drawings for projects without photos.
- `data/*.ts` — Modular content layer (`profile.ts`, `expertise.ts`, `projects.ts`, `experience.ts`, `achievements.ts`, `research.ts`, `creative.ts`, `navigation.ts`).
- `.github/workflows/deploy.yml` — GitHub Actions workflow deploying `./out` directly to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

## GitHub Pages Deployment

1. Create a repository under `github.com/Kishore-VS` (either `Kishore-VS.github.io` for root hosting or any repository name like `portfolio` — `.github/workflows/deploy.yml` sets `NEXT_PUBLIC_BASE_PATH` automatically).
2. Push the `main` branch.
3. In the repository on GitHub, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. *(Optional)* For direct in-page form submission on GitHub Pages, set `NEXT_PUBLIC_CONTACT_ENDPOINT` (e.g. a Formspree endpoint) under **Settings → Secrets and variables → Actions → Variables**. When unset, the form composes a pre-filled `mailto:kishorevs1247@gmail.com` draft.
