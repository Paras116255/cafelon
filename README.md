# Cafelon

Website for Cafelon, a café and salon in Kharadi, Pune. Next.js (App Router), TypeScript, plain CSS.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the finished site to out/
npm run typecheck
```

## Where to edit

| What | File |
| --- | --- |
| Address, hours, phone numbers, Instagram, map | `src/data/site.ts` |
| Café menu and prices | `src/data/menu.ts` |
| Salon services (add `price` to show one) | `src/data/salon.ts` |
| Hiring phone and email | `careers` in `src/data/site.ts` |
| WhatsApp messages and form rules | `src/lib/booking.ts`, `src/lib/application.ts` |
| Colours, type and buttons | `src/app/globals.css` |
| Photographs (keep the file names) | `public/images` |

## Hosting on Cloudflare

The site is exported as plain files, so it needs no server. `wrangler.jsonc` tells Cloudflare to publish the `out` folder. Import the GitHub repository in Cloudflare (Workers & Pages) with:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build variable | `NEXT_PUBLIC_SITE_URL` = the live address, starting with `https://` |

The `name` in `wrangler.jsonc` must match the project's name in Cloudflare.

Use `npm run build`, not `npx next build`: it first makes the smaller copies of each photo (`scripts/images.mjs`), which are not stored in the repository.

## Before launch

1. **Salon prices.** The salon PDF has none, so the page invites guests to ask on WhatsApp.
2. **Instagram.** Add the profile URL to `src/data/site.ts`. The footer says "coming soon" until then.
3. **Domain.** Set `NEXT_PUBLIC_SITE_URL` in Cloudflare, or in `.env.local` (see `.env.example`), before building.
4. **Photography.** Current images are licensed stock, listed in `IMAGE-CREDITS.md`. Replace them with photographs of Cafelon.
5. **Building name.** The salon PDF says "Innovative Tower, opposite Zensar". The site uses SSR Tower, from the brief.
6. **Hiring email.** Add it to `careers` in `src/data/site.ts`. The Join Our Team page leaves the email line out until then. Its staff photo (`team.jpg`) is stock too.
