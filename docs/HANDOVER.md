# AI handover — Janeev Foundation Website

**For any AI coding agent (Claude Code, opencode, ...) continuing this project.**
Read this whole file before changing anything. When you build something new or the
owner makes a decision the code doesn't explain, update this file in the same commit.

Other docs (all in `docs/`):
- `ARCHITECTURE.md` — how the system is built and what every feature does (developer doc)
- `HELP.md` — how to run the project and set it up on a new machine
- `DEPLOY.md` — production deployment plan for the VPS

> The GitHub repo is **public**. Never commit passwords, server IPs, `server/.env`,
> database dumps (they contain admin logins) or `server/uploads/`.

---

## 1. Project in one paragraph

Website for **जाणीव फाउंडेशन (Janeev Foundation), Ratnagiri**, an NGO, domain
**janeevfoundation.org**. Public site in **Marathi**. Two separate apps in one repo:
**`client/`** = React (Vite) frontend, **`server/`** = small Express/MySQL API used for the homepage banner carousel and an admin panel. The owner
is a freelance developer building it for the foundation. Small site, light logic.

## 2. Current status (update this section as work progresses)

Done:
- All public pages with real content (from the client's brief + profile PDF photos)
- Homepage banner carousel backed by MySQL, with local fallback
- Admin login (JWT) + Banner manager (upload with 2064x512 crop, enable/disable, delete, max 5 active)

Stubs (UI exists, nothing is saved):
- Admin Gallery manager, Admin Awards manager
- Volunteer form, Contact form

Waiting on the client:
- Donate page bank/UPI details
- Real upcoming events for News & Events
- Real YouTube video IDs (`client/src/data/galleryVideos.js` has `REPLACE_WITH_YOUTUBE_ID`)
- Facebook/Instagram/YouTube links (`orgInfo.social` in `client/src/data/siteContent.js` are `#`)

Deployment (as of 2026-12-22):
- BigRock self-managed VPS bought: plan "NVMe 4" (4 GB RAM, 100 GB NVMe), 12 months.
  Was still provisioning on 2026-12-22 — not set up yet.
- OS decision: Ubuntu (24.04 if offered, else 22.04 + free Ubuntu Pro).
- No Acronis backup add-on; using nightly mysqldump + uploads -> Google Drive via rclone.
- Required code changes before go-live are listed in `DEPLOY.md` section 0
  (apiBase same-origin fix, bind API to 127.0.0.1, forms, login rate limit). **Not done yet.**

Suggested next tasks, in order:
1. `DEPLOY.md` section 0 code changes
2. Deploy to the VPS following `DEPLOY.md`
3. Gallery backend, then Awards backend (copy the banners pattern — see ARCHITECTURE.md §6)
4. Volunteer/Contact forms -> MySQL

## 3. Rules you must follow

1. **All data access goes through `client/src/data/api.js`.** Pages/components must not import
   `siteContent.js`, `workAreas.js`, `gallery.js`, etc. directly. (Exception that exists
   today: `Layout.jsx` imports `orgInfo` directly — fine to leave, don't add more.)
2. **Never hardcode `localhost`** for the API — use `getApiBase()` from `client/src/utils/apiBase.js`.
3. **Keep the fallback pattern:** public pages must still render if the API is down.
4. **Passwords in `logincrd` are plain text on purpose — the client asked for no hashing.**
   Do not change this unless the owner asks.
5. Public site text is **Marathi**. Admin panel text is also Marathi; error messages from
   the API to admin are Marathi or English (existing mix is fine).
6. Use the brand Tailwind scales (`primary-*`, `accent-*`, `gold-*`), not raw hex.
7. Don't add UI/component libraries without asking. Plain React + Tailwind.
8. Don't replace the real foundation photos with stock images.
9. Run `npm run lint` (in `client/`) after changes and check the page in the browser.
10. Commit small, clear commits. Never commit `.env` secrets or uploads.

## 4. Client decisions (don't change without asking)

- Brand colors: lime green **#9DCF16** (`primary`), orange **#FBB33A** (`accent`),
  yellow **#F2CC2B** (`gold`). Fonts: Noto Sans Devanagari + Poppins.
- Banner images are exactly **2064 × 512 px**; the admin upload crops to this.
- Max **5 active banners**; new uploads start **disabled**.
- Visual style follows the client-approved mockups (not in the repo; they are in the
  owner's local project folder: ChatGPT mockup image, sample1.png, sample2.png,
  color swatch JPGs, the content brief `JANEEV FOUNDATION WEBSITE WORK.docx`
  and the profile PDF).
- Floating WhatsApp button (number from `VITE_WHATSAPP_NUMBER`).

## 5. How to run (short — full version in HELP.md)

MySQL running, then:
```
cd Website/client && npm run dev    # frontend  http://localhost:5173
cd Website/server && npm run dev    # API       http://localhost:4000
```

## 6. Owner / workflow notes

- Owner works on more than one laptop. Code syncs through GitHub
  (`origin` = github.com/Sanket-95/janeev-foundation).
- **Branches:** `dev` = source + docs + AI files — **work and commit here**.
  `main` = website source only (`client/`, `server/`, README), deployed to the VPS.
  Never merge `dev` into `main` and never add docs/AI files to `main`. Releasing to
  `main` copies only `client/` and `server/` — exact commands in HELP.md §6. Only
  release when the owner asks.
  Database content and `server/uploads/` do **not** sync through git — see HELP.md §4.
- Owner may use opencode (free models) as well as Claude. `opencode.json` loads this
  file automatically; `CLAUDE.md` imports it for Claude Code.
- Owner prefers short, direct answers and plain commands over helper scripts
  (a start .bat was removed on request — use the normal npm commands).
