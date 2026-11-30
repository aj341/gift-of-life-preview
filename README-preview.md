# Gift of Life preview site (assembled 30 Nov 2026)

All 8 pages in one Astro site, base-path aware for GitHub Pages.

- Routes: / (Home option B), /about/, /news/, /organ-donation/, /events/, /sponsorship/, /donate/, /contact/
- News, Sponsorship, Contact are the final versions from final-pages/ (swapped in 30 Nov). Links checked: 0 broken.
- Nav lives in src/data/site.ts. Use `to('page/#anchor')` for internal links and `asset('img/x.jpg')` for files, so the base path works.
- Fonts.astro loads Poppins from public/fonts and adds the noindex meta tag. public/robots.txt blocks crawlers. public/.nojekyll is included.
- Build for Pages: `npm ci && BASE_PATH=/gift-of-life-preview npm run build` (output in dist/)
- Not pushed anywhere yet. AJ said stop on 30 Nov; wait for his go before creating the repo.
