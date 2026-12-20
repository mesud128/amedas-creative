# Amedas Creative

Next.js (App Router), TypeScript, Tailwind CSS 4, Framer Motion.

## Run locally
```
npm install
cp .env.example .env.local
npm run dev
```

## Environment variables
- `NEXT_PUBLIC_SITE_URL`: your final production URL, for example `https://amedas.example`. The QR code, sitemap, robots and metadata all read it. Until it is set, the QR section shows a warning.
- `CONTACT_WEBHOOK_URL`: endpoint that receives form submissions as JSON (for example a Formspree form URL). Without it, the form shows an error and never claims success.

## Placeholders to replace
Contact details and social links: `src/lib/site-config.ts`. Projects, services and process: `src/data/content.ts`. Images: `public/work/`.

## Deploy to Vercel
1. Run `npm run build` locally and fix any error.
2. Push to GitHub and import the repository in Vercel.
3. Add the two environment variables above, with your final domain in `NEXT_PUBLIC_SITE_URL`.
4. Deploy, then add your custom domain under Project Settings > Domains and update `NEXT_PUBLIC_SITE_URL` to match.

## Verify the QR code before printing
1. Open `/contact#qr` on the deployed site.
2. Scan the code with a phone and confirm it opens the portfolio.
3. Download the PNG and the SVG, then scan each again.
"# amedas-creative" 
