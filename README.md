# Quran Web App

A production-ready Quran reader built with Next.js App Router, Tailwind CSS, and static generation.

## Features

- Surah list page with 114 Surahs
- Dynamic Ayah pages with Arabic text and English translation
- Client-side search of translation text
- Global settings panel for Arabic font and text sizes
- Responsive design for mobile and desktop
- Local storage persistence for reading preferences

## Scripts

```bash
npm install
npm run dev
npm run build
npm run start
```

## Deployment

This app is ready for deployment on Vercel or Netlify. It uses Next.js App Router and an internal API route for Ayah data.

- `npm run build` prepares the static and server-rendered pages
- `npm run start` runs the production server

## Notes

- The app loads ayah data through `/api/quran/[id]`
- Settings are stored in `localStorage`
- Adjust `tailwind.config.ts` to extend the theme or add new utilities
# quran
