# Wardrobe

A minimal, visual clothing encyclopedia for men's garments, fabrics, fits, and construction terminology.

Wardrobe is a static reference library rather than an e-commerce store or fashion blog. It helps visitors identify garment styles, compare similar items side by side, understand fabric and fit terminology, and decode common retail product descriptions.

## Features

- **7 Organised Categories**: Upperwear, Bottomwear, Outerwear, Footwear, Accessories (including Watches), Fabrics and Materials, and Fits and Construction.
- **58 Structured Entries**: Dedicated pages (`/glossary/<slug>` and `/fabrics/<slug>`) with definitions, identification cues, materials, fit notes, "don't confuse with" callouts, and product examples linked to Google Shopping (`udm=28`).
- **10 Side-by-Side Comparisons**: Practical breakdowns (`/compare/<slug>`) covering pairs such as Windbreaker vs Rain Jacket, Bomber vs Harrington, Oxford vs Poplin Shirt, Straight vs Tapered Fit, Oxford vs Derby Shoes, and Dress Watch vs Dive Watch.
- **Shopping Terminology Guide**: Beginner-friendly explanations (`/shopping-guide`) for retail terms including GSM, DWR, water-resistant vs waterproof, garment vs body measurements, French terry, fleece, twill, and raglan sleeves.
- **Client-Side Alias Search**: Instant search (`Cmd/Ctrl + K` or `/`) across entry titles, synonyms/aliases (e.g., *windcheater*, *trucker jacket*, *crewneck*, *goggles*), categories, comparisons, and shopping guide terms.
- **Technical Construction Diagrams**: Inline SVG diagrams for fit proportions, lower-leg silhouettes, shoe lacing systems, and knit vs weave structures.
- **Zero-Backend Static Output**: Prerendered into static HTML/CSS/JS (`dist/client`) for direct hosting on GitHub Pages.

## Tech Stack

- **Framework**: React, TypeScript, TanStack Start / TanStack Router
- **Styling**: Tailwind CSS v4 with Geist Sans and Geist Mono
- **Content**: Structured Markdown with YAML frontmatter
- **Runtime & Package Manager**: Bun

## Project Structure

```
.
├── .github/workflows/deploy.yml   # GitHub Pages deployment workflow
├── content/
│   ├── upperwear/                 # T-shirts, shirts, sweatshirts & hoodies
│   ├── bottomwear/                # Jeans, trousers, cargos, joggers
│   ├── outerwear/                 # Jackets & coats
│   ├── footwear/                  # Sneakers, dress shoes, boots
│   ├── accessories/               # Watches, belts, bags, headwear, eyewear
│   ├── fabrics/                   # Fibres, weaves, knits, leather
│   ├── fits/                      # Fits & construction terminology
│   └── comparisons/               # Side-by-side comparison guides
├── scripts/
│   └── validate-content.ts        # Build-time frontmatter & cross-link validator
├── src/
│   ├── components/                # UI components & SVG construction diagrams
│   ├── data/                      # Shopping terminology guide data
│   ├── lib/                       # Content loader, schema, search, markdown parser
│   ├── routes/                    # TanStack Router file-based routes
│   └── styles/                    # Global Tailwind & editorial prose styles
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

Install dependencies:

```sh
bun install
```

Start the development server:

```sh
bun run dev
```

Validate content frontmatter and cross-references:

```sh
bun run validate:content
```

Run TypeScript typechecking:

```sh
bun run typecheck
```

Build and prerender the static site into `dist/client`:

```sh
bun run build
```

## Content Schema & Authoring

All Markdown entries in `content/` are validated against [src/lib/content-schema.ts](src/lib/content-schema.ts) by [scripts/validate-content.ts](scripts/validate-content.ts) before every build.

The validator enforces:
- Required frontmatter fields (`title`, `slug`, `category`, `subcategory`, `summary`, `addedAt`).
- Strict key allowlists to prevent field-name drift over time.
- Lower-kebab-case `slug` matching the filename and `category` matching the parent folder.
- Valid `related`, `dontConfuseWith`, `leftSlug`, and `rightSlug` cross-references.

To add local reference images, place them under `public/images/<category>/` and reference `/images/<category>/<filename>` in the entry's `images` or `examples` frontmatter.

## Deploying to GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository settings, go to **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The workflow in [.github/workflows/deploy.yml](.github/workflows/deploy.yml) automatically installs dependencies with Bun, sets `VITE_BASE_PATH` to `/<repo-name>/`, builds `dist/client`, and deploys to GitHub Pages.
