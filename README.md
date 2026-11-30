# Gift of Life Foundation site (Astro + Tailwind)

Design system v1, 30 Nov 2026. Review page: https://claude.ai/artifact/8efJPFYeHuihiKGx7E9iAf

- `src/styles/global.css`: all tokens (colour, type, spacing, radius, shadow) in Tailwind v4 `@theme`.
- `src/components/`: Logo, Button, Icon, SiteHeader, SiteFooter, PageHero, StoryCard, EventCard, PastEventGallery, SponsorStrip, DonateBand, StatBlock, SocialFeed, ContactForm.
- `src/data/site.ts`: nav, socials, DonateLife link, email.
- `public/brand/`: traced logo SVGs (full colour, reversed, white, charcoal, mono currentColor; `mark-*` is hearts only).
- `src/pages/index.astro`: the review page.

```
npm install
npm run dev            # local
npm run build          # production, root-relative asset paths
npm run build:review   # relative paths, for the single-page review
```
