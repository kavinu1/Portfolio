# Kavinu Vanniarachchi: portfolio

React, TypeScript (strict), Vite, Tailwind CSS and Framer Motion. Hosted on Cloudflare Pages.

## Local setup

You need Node.js 22.18 or newer.

```bash
npm ci
cp .env.example .env
npm run dev
```

The site runs at http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript only |
| `npm test` | Tests for the cloud simulation and the content files |
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the build locally |

## Environment variables

Vite reads these at build time and puts them in the browser bundle, so never store a secret in them.

| Variable | Purpose |
|---|---|
| `VITE_FORMSPREE_ID` | The ID from your Formspree endpoint, `https://formspree.io/f/<ID>`. Without it, the contact form shows an error and offers your email address. |
| `VITE_SITE_URL` | Public address with no trailing slash. Without it, the canonical link, `og:url`, `og:image` and `sitemap.xml` are left out. |

## Updating content

All content is in `src/data`. Components do not need to change.

| File | Content |
|---|---|
| `profile.ts` | Name, title, links, education, languages, pipeline |
| `skills.ts` | Skill groups |
| `experience.ts` | Roles, newest first |
| `projects.ts` | Projects; `featured: true` puts one on the home page |
| `certifications.ts` | Certificates, newest first |
| `journey.ts` | Journey graph, oldest first; each `kind` is a branch |
| `cloudDemo.ts` | Text for the interactive cloud simulation (its behaviour is in `src/lib/cloud.ts`) |
| `seo.ts` | Page titles and descriptions |

Files these refer to:

- `public/resume.pdf`: the "Download resume" file. Remove your phone number and address from it first. Until it exists, "Contact me" is shown instead of that button.
- `public/badges/`: badge images, set through `badge` in `certifications.ts`; courses without one use a drawn `emblem`
- `public/screenshots/`: project pictures (1200 x 750 WebP), set through `visual` in `projects.ts`

## Docker

```bash
docker compose up --build
```

Open http://localhost:8080. Stop it with `docker compose down`.

The [`Dockerfile`](Dockerfile) builds the site with Node.js, then copies only the result into an Nginx image that runs as a non-root user. Nginx falls back to `index.html` for unknown routes. Compose passes in the variables from `.env`; rebuild after changing one.

The image runs on any host that accepts containers. It listens on port 8080.

## Deployment

Cloudflare Pages builds and deploys the site from GitHub. It hosts static files, so it runs `npm run build` itself and does not use the Docker image. No API keys are stored anywhere.

- **Push to `main`:** Cloudflare publishes the live site.
- **Pull request:** GitHub Actions runs install, lint, type-check, tests and build, and builds and tests the Docker image. Cloudflare adds a preview link.

Cloudflare deploys `main` without waiting for GitHub Actions. To make sure only checked code goes live, protect `main` in GitHub and require the `check` and `docker` jobs.

### First-time setup

1. Push this project to a GitHub repository.
2. In the [Cloudflare dashboard](https://dash.cloudflare.com), create a **Pages** project (not a Worker) and connect that repository.
3. Use these build settings:

   | Setting | Value |
   |---|---|
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

4. Add the environment variables `VITE_SITE_URL` (for example `https://your-project.pages.dev`) and `VITE_FORMSPREE_ID`.
5. Deploy. After changing a variable later, deploy again, because Vite reads them at build time.

Unknown routes fall back to the app automatically, because the build has no top-level `404.html`. Do not add one. Caching and security headers are in `public/_headers`. The Content Security Policy is written into each page by `vite.config.ts`; if you load anything from a new host, add it there.
