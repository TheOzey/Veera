# Veera - UX Portfolio

Personal portfolio built with React, Vite, Tailwind CSS v4 and [beUI](https://beui.dev) motion components.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build                          # site served from a domain root
BASE_PATH=/UX-Portfolio/ npm run build # site served from a sub-path (GitHub Pages)
```

Pushing to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.

## Where things live

- `src/data.ts`: home and About page content
- `src/case-studies/`: one file per case study; `passwords.ts` holds the NDA password hash
- `public/`: favicon, resume PDF and locally stored case study images
