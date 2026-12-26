# akiliunde.com

The Akiliunde studio site: React 19, Vite 8, Tailwind CSS 4. Deployed on Netlify.

```sh
npm install
npm run dev     # local server
npm run lint    # oxlint
npm run build   # production build in dist/
```

## Editing content

All copy lives in `src/data/`. Components only render it.

| File | What it holds |
| --- | --- |
| `site.js` | Company name, email, phone, nav and social links |
| `projects.js` | Case studies: summary, problem, solution, impact, how it works, stack, metrics |
| `services.js` | Services, the filter groups, and typical deliverables |
| `proof.js` | Testimonials and headline numbers |

Every project, social link, testimonial and stat has a `status`. Only `'published'` items appear on the site; `'draft'` items are kept in the file but hidden. Metrics also need `verified: true` before they show.

Case studies open in a drawer and can be linked directly at `https://akiliunde.com/#work/<slug>`.

## Static pages

`public/lost-in-the-maze/` holds the game's support and privacy pages. `public/ads.txt` and `public/app-ads.txt` are for AdSense/AdMob.
