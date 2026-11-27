# Philasande Medicare — Website (v1)

Next.js 15 · TypeScript · Tailwind CSS · Framer Motion · Lucide. No database in this version.

## Run locally
```bash
npm install
npm run dev
```

## Where to update content
| What | File |
|---|---|
| Contact details, hours, social links | `lib/site.ts` |
| Services (flip `confirmed` once verified) | `lib/services.ts` |
| Doctor qualifications / bio | `app/about/page.tsx` (`profile` object) |
| Verified patient reviews | `lib/testimonials.ts` |
| Blog articles | `lib/blog.ts` |
| Logo & doctor photo | `public/images/` |

## Navitas integration
Demo mode is the default and is clearly labelled. Nothing entered in the demo is stored or sent.
To go live, once Navitas supplies authorised access for the practice, set in Vercel:
```
NEXT_PUBLIC_NAVITAS_MODE=live
NEXT_PUBLIC_NAVITAS_PORTAL_URL=<official portal link>
NEXT_PUBLIC_NAVITAS_EMBED_URL=<optional embeddable booking URL>
```
If Navitas provides an API/SDK, implement it in `lib/navitas/client.ts` behind the `NavitasClient` interface, server-side only.

## Contact form email
Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in Vercel. Until then the form validates and opens the visitor's email app with the message pre-filled.

## SEO
Set `NEXT_PUBLIC_SITE_URL` to the custom domain once connected (used by sitemap, canonical URLs and structured data).
