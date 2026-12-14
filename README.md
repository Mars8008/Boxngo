# Box&Go Moving

Home page, built with Next.js (App Router), TypeScript and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

- `lib/content.ts`: every list, phone number, rating, review and tip on the page
- `components/`: one file per section, in the order set by `app/page.tsx`
- `app/globals.css`: colors and shared styles
- `public/images/`: logo, photos and icons

## Before going live

- Replace everything in `[BRACKETS]` and everything marked `SAMPLE` in `lib/content.ts`, and the company story in `components/about.tsx`.
- Connect the form in `components/estimate-form.tsx`. It does not send anything yet; it asks the visitor to call.
# Boxngo
