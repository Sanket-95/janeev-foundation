# Janeev API (banners + admin login)

Express + MySQL backend. Serves banner metadata for the homepage
carousel, a JWT-based admin login (`/login` on the frontend), and an
admin banner-management API (list / enable / disable / upload) behind
`/admin` on the frontend.

Uploaded banner images are stored and served **by this server**
(`server/uploads/banners/`), not the frontend — that's what lets an
admin upload a new banner without redeploying the site. The database
only stores the filename + metadata, never binary image data.

## Setup

1. Create the database and tables:
   ```
   mysql -u root -p < schema.sql
   ```
   (adjust user/host as needed — this also seeds the `banners` rows for
   `janeevbanner.png` / `janeevbanner3.png`; `logincrd` is created empty
   on purpose, see below)

2. `server/uploads/` is gitignored (it's runtime-uploaded content, not
   source). On a fresh clone, copy the two existing images in before
   starting the server so the seeded DB rows resolve to real files:
   ```
   mkdir -p uploads/banners
   cp ../client/public/banners/janeevbanner.png ../client/public/banners/janeevbanner3.png uploads/banners/
   ```

3. Copy `.env.example` to `.env`, fill in your DB credentials, and set
   `JWT_SECRET` to a long random string (used to sign login sessions —
   the session token is still signed even though the stored password
   itself is plain text).

4. Install and run:
   ```
   npm install
   npm run dev     # auto-restarts on .js file changes (not node_modules)
   ```

5. Create your first admin login:
   ```
   node scripts/createAdmin.js youradminname yourpassword admin
   ```
   `logincrd.user` has no unique constraint, so running this twice with
   the same username adds a second row rather than updating — see the
   comment in `scripts/createAdmin.js`.

Server listens on `http://localhost:4000` by default.

## API

- `GET /api/banners` — public. Up to 5 active banners (`is_active = 1`),
  ordered by `display_order`. Falls back to the single most recent
  banner if none are active.
- `POST /api/auth/login` — `{ username, password }` -> `{ token, username, role }`.
  Plain-text password compare against `logincrd.password`. Token valid 8h.
- `GET /api/admin/banners` — **admin only.** Every banner regardless of
  status, active-first.
- `PATCH /api/admin/banners/:srNo/toggle` — **admin only.** Flips
  `is_active`. Rejects with a 400 if enabling would push the active
  count past 5.
- `POST /api/admin/banners` — **admin only.** Multipart upload
  (`image` file + `banner_name` + `publisher_name` + optional
  `link_url`). New banners start disabled — enable via the toggle above.

Admin routes require `Authorization: Bearer <token>` from `/api/auth/login`.

## Frontend wiring

The frontend's `client/src/data/api.js` → `getBanners()` fetches from
the API base URL (from `VITE_API_PORT` in `client/.env`, see `client/src/utils/apiBase.js`). If the API is unreachable or
returns nothing, it silently falls back to the local banner list in
`client/src/data/banners.js` so the public site never breaks without a backend
running. The admin banner-management pages (`/admin/banners`) have no
such fallback — they require the backend.
