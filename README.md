# DRYV - Web Prototype

This is a minimal prototype of DRYV (fitness social app) built with Vite + React + Tailwind.

Features:
- Profile page (store profile in localStorage)
- Feed page (create posts with image & caption, stored in localStorage)
- Streak page (computes consecutive daily posts)

Quick start (Windows PowerShell):

```powershell
cd d:/dryv-web-app
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

Notes:
- Images are stored as data URLs in localStorage, so this is only for prototypes.
- No backend or authentication yet.

Next steps:
- Add pagination or post deletion
- Add profile editing UI improvements
- Add simple unit tests
