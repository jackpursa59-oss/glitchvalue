# Glitch Values (AMGV) — Self-Hosted Full Package

Everything needed to host Glitch Values (AMGV) anywhere (VPS, Render, Railway, Fly.io, Pterodactyl, Replit, or local Node.js) with zero AI Studio dependencies.

## Quick Start

1. Install Node.js 20+ and extract this ZIP folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Create `.env` from `.env.example`:
   - `PORT=3000` (or let your hosting provider set `PORT`)
   - `GEMINI_API_KEY` is **optional** — the built-in Admin AI Editor runs locally and works 100% without any external API key.
4. Start the server:
   ```bash
   npm start
   ```
   Or build & run in production mode:
   ```bash
   npm run build
   NODE_ENV=production npm start
   ```

## Included Data & Features
- **Catalog (`data/pets.json`)**: 1,778+ Adopt Me pets & items with AMVGG + Elvebredd values, potion multipliers, and AMVGG-synced demand.
- **Hourly Auto-Sync**: Automatically checks live AMVGG & Elvebredd feeds every 1 hour and logs changes to `data/updates.json`.
- **Admin Panel (`/admin`)**: Password required on every visit (`oceanzyadm1n`). Direct controls for Site & Announcement Studio (speed, repeats, style, color), Pet & Value Manager, Public Theme Creator, Live Sync, Updates Log, Moderation, and Backups.
- **18-Slot WFL Calculator, Values Page, Live WFL Chat, Updates Log, Haetae Typhoon Effects, Themes & Autoplay Music**.
