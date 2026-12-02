# ZoneNow (World + US Time Zones)

Modern timezone map app built with Vite + React + TypeScript + Tailwind (shadcn/ui).

## Features
- US-first experience at `/` with hover tooltip + click/tap-to-lock state selection
- World timezone map at `/world` with hover tooltip + click-to-pin UTC band
- City search (IANA timezone) with live local time + UTC offset label
- Zoom + pan controls on the world map
- Dark mode toggle (system/light/dark)
- Per-state time page + simple converter

## Dev
- `npm install`
- `npm run dev`

## Cloudflare Workers
- Build the site with `bun run build`.
- Deploy the generated `dist` directory with `npx wrangler deploy`.

## Notes
- World country outlines are loaded from `world-atlas` via a CDN URL inside `src/components/world/WorldTimezoneMap.tsx`.
- “UTC bands” are longitude-based (15° per hour); real borders/DST differ. City times use the browser `Intl` API with IANA timezones.
