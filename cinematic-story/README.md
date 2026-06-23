# 🎬 Cinematic Coding Journey

A cinematic storytelling website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion — telling the journey of a student who fell in love with coding.

## Tech Stack

- **Next.js 15** App Router
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Dark Theme / Minimalist B&W**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Replace Character Image

Simply replace `public/character.png` with any PNG image (transparent background recommended).

The image source is configurable in:
```
components/sections/CharacterSection.tsx
```

```ts
const characterImage = '/character.png'  // ← change path here
const characterAlt   = 'Your alt text'
```

## Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | **Intro** | Full-screen animated opening text |
| 2 | **Beginning** | "awalnya cuma penasaran" |
| 3 | **Search** | Realistic Google search with typing animation |
| 4 | **First Code** | Code editor with Hello World |
| 5 | **Journey** | Floating code snippets + parallax |
| 6 | **Growth** | Tech stack timeline (HTML → Next.js) |
| 7 | **Portfolio** | Glassmorphism project cards |
| 8 | **Character** | Anime character showcase |
| 9 | **Ending** | Cinematic zoom-out + fade |

## Build for Production

```bash
npm run build
```

Output is in the `out/` folder (static export).

## Tips for TikTok Recording

- Use **OBS** or **QuickTime** to record your screen
- Set browser to **1080×1920** (portrait) or crop in post
- Scroll slowly through sections
- The loading screen + scroll-triggered animations make for great content
