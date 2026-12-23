# Setup
1. Copy media (not in the zip, too large): `npm install`, then `node convert.mjs ../Phoenomenon-Website --assets`
2. Create a Supabase project and run `supabase/migrations/202612230001_initial_supabase.sql` in the Supabase SQL Editor.
3. Create an Authentication user for the admin email, then insert that email into `public.admin_users`.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` or Vercel.
5. Run `npm run dev`. Site: http://localhost:5173, blog: /blog, admin: /admin
6. Production: `npm run build` and deploy the `dist` folder to Vercel.

Edit pages in `src/pages`, navbar/footer in `src/components`. Do not run convert.mjs without `--assets`: it overwrites your edits.
Original page scripts still run through `src/useLegacy.js`.
