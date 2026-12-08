# Rod's Pawz — rodspawz.com

Homemade Organic Dog Treats & Fun Stuff, since 2003. An informational site
(no store) in memory of Rodney, 1988–2001.

Built with Next.js (App Router) and TypeScript, styled in plain CSS. No database
and no CMS. All the words live in small files you can edit directly.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (what Vercel runs)
```

## Where things live

| To change…                         | Edit                                  |
| ---------------------------------- | ------------------------------------- |
| Site name, tagline, nav, footer    | `content/site.ts`                     |
| The "What We Made" scrapbook       | `content/gallery.ts`                  |
| The bake-your-own recipe           | `content/recipe.ts`                   |
| Press mentions                     | `content/press.ts`                    |
| Page text                          | `app/<page>/page.tsx`                 |
| Colors, fonts, layout              | `app/globals.css` (top of file)       |
| Photos                             | `public/images/`                      |
| Redirects from the old .htm pages  | `next.config.ts`                      |
| Notes for AI assistants/crawlers   | `public/llms.txt`                     |

To add a photo to a gallery item, drop the file in `public/images/` and set
`image: "your-file.jpg"` on that item in `content/gallery.ts`. Items without a
photo show the RP paw instead.

## The look

Taken from the original FrontPage site and the packaging:

- Periwinkle page `#A0B1DE` (the old `bgcolor`)
- Plum paw `#432B43` from the RP logo
- Cream panels `#FFFFEF` (the old product-info tables)
- Bandana yellow for accents
- Patrick Hand for the hand-lettered labels, with Nunito for body text. Both
  are self-hosted via `@fontsource`, so the build makes no network calls.

## Deploy

The Vercel project `rodspawz` builds `main` automatically. To point
rodspawz.com at it, add the domain under Vercel → Project → Settings → Domains
and update DNS at the registrar as Vercel instructs.

The previous shop draft is preserved on the `archive/shop-draft-2026-11` branch.
