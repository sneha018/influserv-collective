# Influserv Collective — Minimal Creator Roster (React + Vite + Tailwind)

Monk-E Creators inspired minimal talent & creator showcase template built for **Influserv Collective**.

## Quick Start (VS Code)

1. Extract this ZIP and open the `influserv-collective` folder in VS Code.
2. Open the VS Code terminal (`Ctrl + ~`) and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local URL shown in terminal (usually `http://localhost:5173`).

## Easy Customization
- **Add/Edit Creators:** Open `src/data/creators.js` and update the `CREATORS` array with your real creator photos, handles, reach, and brand logos.
- **Categories:** Edit `CATEGORIES` in `src/data/creators.js`.
- **Production Build (for Hostinger / cPanel static upload):**
  ```bash
  npm run build
  ```
  Upload the contents of the generated `dist/` folder to your hosting `public_html`.
