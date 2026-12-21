# Setup
1. Copy media (not in the zip, too large): `npm install`, then `node convert.mjs ../Phoenomenon-Website --assets`
2. Copy `.env.example` to `.env`, set your password and secret, and start MongoDB (local or Atlas).
3. Run `npm run server` and, in a second terminal, `npm run dev`. Site: http://localhost:5173, blog: /blog, admin: /admin
4. Production: `npm run build && npm run server`

Edit pages in `src/pages`, navbar/footer in `src/components`. Do not run convert.mjs without `--assets`: it overwrites your edits.
Original page scripts still run through `src/useLegacy.js`.
