# Mangla Greens Housing (MGH) — Layout-Only Mode

One-page project briefing website for **Mangla Greens Housing (MGH)**, presented by **Ravi Estate** and prepared by **Team Zepra Tech**.

## Stack
- Vite + React + TypeScript
- Tailwind CSS v4
- Framer Motion + Lenis smooth scroll
- `lucide-react` + `@vercel/analytics`

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Connect this repository to Vercel (or run `vercel --prod`).
2. `vercel.json` is preconfigured for Vite (`dist` output + immutable asset caching).

## Adding Media & Updating Content
1. Place optimized images/videos in `public/assets/...` matching the expected paths in `content/media-manifest.json`.
2. Set `"exists": true` and update `"alt"` for each populated slot in `content/media-manifest.json`.
3. Update `content/project.json`, `content/faqs.json`, and `content/claims.md` with confirmed facts (`verified: true` for verified claims).
4. Any field left as `"[TO CONFIRM]"` or `verified: false` is automatically hidden in production builds.
