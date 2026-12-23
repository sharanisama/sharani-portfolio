# Sama Sharani Reddy - Portfolio

A responsive, accessibility-minded portfolio for Dublin-based software developer Sama Sharani Reddy. The site follows the supplied light editorial design reference and uses verified resume content.

## Stack

- Next.js App Router and TypeScript
- CSS design system with responsive layouts
- Lucide icons
- Vitest and Testing Library
- Static export for straightforward hosting

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

The production static export is generated in `out/`.

## Content maintenance

Profile, project and skills content is centralised in `src/content/site.ts`. The authenticated portrait and resume live under `public/`. Project pages are statically generated from the project collection.

## SEO and accessibility

The project includes page metadata, canonical URLs, Open Graph/Twitter metadata, Person JSON-LD, sitemap, robots rules, a web manifest, semantic landmarks, keyboard navigation, focus states and reduced-motion support.

## Deployment

The site is configured as a static export. Set the final production domain in `src/app/layout.tsx`, `src/app/sitemap.ts` and `src/app/robots.ts` if it differs from `sharanireddy.dev`. No deployment or public repository is claimed until one is verified.

## Content integrity

No public GitHub profile, project repository, demo URL, performance metric or commercial outcome is fabricated. Add these only after verification.
