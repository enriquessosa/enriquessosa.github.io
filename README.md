# Carlos Jimenez — Portfolio

A static Astro portfolio covering my Proxmox homelab, NixOS workstation, Rust tools and smaller experiments. It uses plain CSS and inline SVG, with no browser JavaScript or analytics.

## Run locally

Use Node.js 24 (22.23.4 or newer) and npm 9.6.5 or newer:

```sh
npm ci
npm run dev
```

Astro prints the local URL, usually `http://localhost:4321`.

## Build and verify

```sh
npm run build   # generate the production site in dist/
npm run check   # build and check pages, metadata, links, and sitemap
npm audit       # inspect dependency vulnerabilities
npm run preview # preview the production build locally
```

## Update content

- `src/data/site.ts` contains the name, GitHub profile, and homepage introduction.
- `src/data/lab.ts` holds the homelab overview and related case studies. Keep the overview first.
- `src/data/projects.ts` adds the workstation and Rust tools. Each project generates a detail page and a sitemap entry. The homepage features the lab overview, workstation and Rust tools.
- `src/components/Machine.astro` draws the homepage laptop. The hinged ThinkBook switches between a Rust workspace and the homelab on hover or keyboard focus. Tapping the laptop toggles the lab. Reduced motion disables transitions.
- `src/components/ProjectMark.astro` maps project slugs to small SVG illustrations used in lists and page titles. Add a matching illustration when creating a project.
- `src/components/Architecture.astro` diagrams the lab. `src/components/Desktop.astro` displays the redacted desktop image `public/niri-desktop.webp`. Remove identifying details and metadata before adding a replacement screenshot. Keep private hostnames, addresses, account names and raw logs out of the site.
- The NixOS card uses the [Nix snowflake from Nixpkgs](https://github.com/NixOS/nixpkgs/blob/26f4107e47e3/pkgs/by-name/ca/calamares-nixos-extensions/src/branding/nixos/nix-snowflake.svg) with editor export paths removed.
- `src/pages/projects/index.astro` groups projects and contains short archive notes. Update the expected project list in `scripts/check-build.mjs` when changing the featured set or required routes.
- `src/pages/` contains the home, About, and Projects page structure.
- `src/styles/global.css` contains the site's styles.

Review each repository before adding technical claims. Project descriptions are maintained manually and are not fetched from GitHub during the build.

## Appearance

The site follows the visitor's system color-scheme preference. CSS keeps the existing light theme and applies a restrained dark theme when dark mode is preferred. Changes to the system preference apply automatically; there is no theme toggle or client-side script.

## GitHub Pages deployment

The site is configured for `https://enriquessosa.github.io/` and static output. The workflow in `.github/workflows/deploy.yml` runs on pushes to `main` and manual dispatches. It uses Node.js 24, runs `npm ci` and `npm run check`, uploads `dist/`, then deploys it with the official GitHub Pages actions.

In the repository settings, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. Push `main` to publish; subsequent pushes redeploy automatically. The workflow requires GitHub Actions to have permission to deploy Pages.
