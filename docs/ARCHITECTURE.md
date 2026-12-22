# Architecture & functionality — Janeev Foundation Website

Developer reference: how the system is built and what each part does.

## 1. Overview

```
                    ┌──────────────────────────── Browser ─────────────────────────────┐
                    │  React SPA (Vite build)                                          │
                    │  client/  pages/ ── components/ ──> src/data/api.js (data layer) │
                    └───────────────┬───────────────────────────┬──────────────────────┘
                                    │ local JS modules          │ fetch /api/*, /uploads/*
                                    ▼                           ▼
                  client/src/data/*.js (static        Express API (server/, port 4000)
                         content, photos in              │  routes/  middleware/
                  client/src/assets/images)               ▼
                                                    MySQL `janeev`   +   server/uploads/banners/
                                                    (banners, logincrd)  (uploaded image files)
```

- Most content is **static** and compiled into the frontend bundle.
- Only **banners** and **admin login** use the backend today.
- In production (see `DEPLOY.md`), Nginx serves the built frontend and proxies
  `/api` and `/uploads` to the Node API on the same domain.

## 2. Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 19, React Router 7 (`BrowserRouter`), Vite 8, Tailwind CSS 4 (`@theme` in `client/src/index.css`), react-image-crop |
| Backend | Node.js (dev: v24), Express 4, mysql2 (promise pool), multer (uploads), jsonwebtoken |
| Database | MySQL 8, database `janeev`, utf8mb4 |
| Lint | oxlint (`npm run lint`, inside `client/`) |
| Language | JavaScript ES modules, no TypeScript |

## 3. Folder structure

```
Website/                  git repo root
  README.md, CLAUDE.md, AGENTS.md, opencode.json   entry docs + AI assistant config
  docs/                   this documentation
  client/                 FRONTEND (React + Vite) — own package.json, run npm here
    index.html            Vite entry HTML
    vite.config.js        React + Tailwind plugins; dev server host: true (LAN access)
    .env                  VITE_WHATSAPP_NUMBER, VITE_API_PORT (public values, baked into build)
    .oxlintrc.json        lint config
    public/               favicon; banners/ = 2 seed banner images (copied to server/uploads on setup)
    dist/                 build output (gitignored)
    src/
      main.jsx, App.jsx     bootstrap + route table
      index.css             Tailwind import, brand color scales, fonts, base styles
      pages/                one component per route (public + admin)
      components/           shared UI (Navbar, Footer, Layout, Banner, cards, upload forms, ...)
      data/
        api.js              THE data-access layer — every page/component imports from here
        siteContent.js      org info, stats, about text, navigation menu
        workAreas.js        6 work areas (slug, title, text, images)
        gallery.js          photo gallery items + categories
        galleryVideos.js    YouTube video entries (placeholder IDs)
        mediaCoverage.js    newspaper coverage
        awards.js           awards list
        banners.js          local fallback banners
      assets/images/        real photos extracted from the foundation's profile PDF
      assets/banners/       banner images used by the local fallback
      utils/
        apiBase.js          builds API base URL from the page's hostname + VITE_API_PORT
        adminSession.js     JWT/username/role in localStorage
        scrollDirection.js  scroll direction helper for animations
        youtube.js          YouTube URL/ID helpers
  server/                 BACKEND (Express + MySQL) — own package.json, run npm here
    index.js              Express app: CORS, JSON, static /uploads, routes, port 4000
    db.js                 MySQL pool from server/.env (defaults: localhost/root/no password/janeev)
    schema.sql            creates DB + tables + seeds 2 banners
    routes/banners.js     public banner list
    routes/auth.js        login + token check
    routes/adminBanners.js admin banner CRUD
    middleware/requireAuth.js  JWT check (Bearer token)
    middleware/upload.js  multer config: server/uploads/banners, JPG/PNG/WEBP, 5 MB
    scripts/createAdmin.js     CLI to add an admin login
    uploads/              runtime uploaded files (gitignored)
```

## 4. Frontend

### Routing (`client/src/App.jsx`)

Public routes render inside `Layout` (Navbar + Footer + floating WhatsApp button +
scroll-to-top on route change):

| Path | Page | Content |
|---|---|---|
| `/` | Home | Banner carousel, Hero, animated stats, about teaser, work-area features, awards teaser, call-to-action (Volunteer / Donate / CSR) |
| `/about` | About | About, vision, mission, registrations |
| `/our-work` | OurWork | Grid of the 6 work areas |
| `/our-work/:slug` | WorkAreaDetail | One work area (education, health-care, women-health-nutrition, skill-development, environment, cultural-sports) |
| `/gallery` | Gallery | Photos filtered by category + YouTube videos |
| `/media-coverage` | MediaCoverage | Newspaper coverage |
| `/awards` | Awards | Awards and honours |
| `/csr-partnership` | CSRPartnership | CSR partnership info |
| `/volunteer` | Volunteer | Volunteer form (**stub**) |
| `/donate` | Donate | Donation info (bank/UPI pending from client) |
| `/news-events` | NewsEvents | News & upcoming events (no real data yet) |
| `/contact` | Contact | Contact details + form (**stub**) |
| `*` | NotFound | 404 |

Admin routes (no public Navbar/Footer):

| Path | Page | Notes |
|---|---|---|
| `/login` | Login | Calls `POST /api/auth/login`, stores token in localStorage |
| `/admin` | AdminDashboard | Links to the managers; wrapped in `RequireAdminAuth` + `AdminLayout` (sidebar, logout) |
| `/admin/banners` | BannerManager | **Real**: list, upload (crop), toggle, delete |
| `/admin/gallery` | GalleryManager | **Stub**: form only, logs to console |
| `/admin/awards` | AwardsManager | **Stub**: form only, logs to console |

`RequireAdminAuth` only checks that a token exists in localStorage; the real check is
done by the API on every admin request (`requireAuth` middleware). An expired token
gives 401 from the API.

### Data layer (`client/src/data/api.js`)

Every page gets data from `api.js`. Today most functions return local modules
synchronously; backend-backed ones are `async`:

| Function | Source |
|---|---|
| `getOrgInfo`, `getStats`, `getAbout`, `getNavigation`, `getWorkAreas`, `getWorkArea(slug)`, `getGalleryItems`, `getGalleryCategories`, `getGalleryVideos`, `getMediaCoverage`, `getAwards` | local JS modules |
| `getBanners()` | `GET /api/banners`; **falls back** to `client/src/data/banners.js` if the API fails or returns nothing |
| `loginAdmin`, `getAllBanners`, `toggleBanner`, `uploadBanner`, `deleteBanner` | backend (admin) |
| `submitVolunteerForm`, `submitContactForm`, `uploadGalleryItem`, `uploadAward` | **stubs** (console.log, return `{ ok: true }`) |

To move any content to the backend: add an API route, then change only that function's
body in `api.js`, keeping the same return shape.

### API base URL (`client/src/utils/apiBase.js`)

`protocol://<current page hostname>:<VITE_API_PORT>` — works for localhost and LAN
devices in development. **For production it must return `''` (same origin through
Nginx)** — see `DEPLOY.md` section 0.

### Styling

Tailwind CSS 4 with brand scales in `client/src/index.css`:
`primary` (lime green #9DCF16), `accent` (orange #FBB33A), `gold` (yellow #F2CC2B).
Fonts: Noto Sans Devanagari + Poppins (Google Fonts).

## 5. Backend

### Endpoints

| Method & path | Auth | What it does |
|---|---|---|
| `GET /api/health` | – | `{ ok: true }` |
| `GET /api/banners` | – | Up to 5 active banners ordered by `display_order`; if none active, returns the newest banner |
| `POST /api/auth/login` | – | `{username, password}` -> `{token, username, role}`; JWT valid 8 h; only `is_enable = 1` accounts |
| `GET /api/auth/me` | JWT | Returns current user |
| `GET /api/admin/banners` | JWT | All banners, active first |
| `POST /api/admin/banners` | JWT | multipart: `image` + `banner_name` + `publisher_name`; saved as `banner-<timestamp>.<ext>`; inserted **disabled** at the end of the order |
| `PATCH /api/admin/banners/:srNo/toggle` | JWT | Enable/disable; refuses to enable a 6th banner (Marathi error) |
| `DELETE /api/admin/banners/:srNo` | JWT | Deletes the row and the image file |
| `GET /uploads/banners/<file>` | – | Static uploaded images |

Auth header: `Authorization: Bearer <token>`. Secret: `JWT_SECRET` in `server/.env`
(insecure default + warning if missing).

### Database (`server/schema.sql`)

```
banners
  sr_no INT PK AI | banner_name | file_name | publisher_name
  display_order INT | is_active TINYINT(1) | created_at DATETIME
  INDEX (is_active, display_order)

logincrd
  id INT PK AI | user | password (PLAIN TEXT, client's choice) | roll (= role) | is_enable
```
No unique constraint on `logincrd.user`. Create logins with
`node scripts/createAdmin.js <user> <password> [role]`.

### File storage

Uploaded images live on disk in `server/uploads/banners/` (gitignored). The DB stores
only the filename. **Back up the DB and this folder together.**

## 6. Banner feature end-to-end (pattern to copy for Gallery/Awards)

1. Admin opens `/admin/banners` -> `getAllBanners()` -> `GET /api/admin/banners`.
2. Upload: `BannerUploadForm` lets the admin pick an image, crops it to 2064×512 in the
   browser (react-image-crop + canvas), sends `FormData` -> `POST /api/admin/banners`
   -> multer saves the file -> row inserted with `is_active = 0`.
3. Admin enables it -> `PATCH .../toggle` (max 5 active).
4. Visitor opens `/` -> `Banner` component -> `getBanners()` -> `GET /api/banners`
   -> crossfades between images every 5 s (static if only one).

To build Gallery or Awards backend the same way: add a table in `schema.sql`, a multer
config in `middleware/upload.js` (own folder under `uploads/`), a public route + an admin
route with `requireAuth`, register them in `server/index.js`, then replace the stub and
the local getter in `api.js`.

## 7. Configuration

| File | Keys |
|---|---|
| `Website/client/.env` | `VITE_WHATSAPP_NUMBER`, `VITE_API_PORT` (default 4000). Public — baked into the JS bundle at build time. |
| `Website/server/.env` | `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `PORT`, `JWT_SECRET` (template: `.env.example`). Secret — never commit. |

## 8. Known limitations

- Admin login: plain-text passwords, no rate limiting (add in Nginx for production).
- `cors()` allows all origins (harmless once same-origin behind Nginx).
- Some photos are 400–700 KB; compress before production.
- Gallery/Awards admin, Volunteer/Contact forms are stubs.
