# Help — running and continuing development

## 1. Start the website (development)

1. Start **MySQL** (Windows service / XAMPP / MySQL Workbench — whatever you use).
2. Terminal 1 — frontend (`client/`):
   ```
   cd "D:\Client\Janeev Foundation Website\Website\client"
   npm run dev
   ```
3. Terminal 2 — API (`server/`):
   ```
   cd "D:\Client\Janeev Foundation Website\Website\server"
   npm run dev
   ```
   (Use the folder where you cloned the repo if it's a different laptop.)

| What | URL |
|---|---|
| Website | http://localhost:5173 |
| From phone on same Wi-Fi | http://<PC-IP>:5173 |
| Admin login | http://localhost:5173/login |
| API check | http://localhost:4000/api/health -> `{"ok":true}` |

Stop: press `Ctrl + C` in each terminal.

Production (live server) does **not** use `npm run dev` — see `DEPLOY.md`:
build with `npm run build`, run the API with `pm2`, serve through Nginx.

## 2. Useful commands

The project has two separate apps, each with its own `package.json`:
`client/` (frontend) and `server/` (backend). Run npm commands inside the right folder.

```
# in client/
npm install                 # after cloning / when package.json changes
npm run build               # production build -> client/dist/
npm run lint                # check code

# in server/
npm install
node scripts/createAdmin.js <username> <password> admin   # new admin login
```

Banner images must be **2064 × 512 px** (the admin upload crops to this).

## 3. Set up on a new laptop

1. Install **Node.js 24 LTS**, **Git**, **MySQL 8**.
2. Clone:
   ```
   git clone -b dev https://github.com/Sanket-95/janeev-foundation.git Website
   cd Website\client && npm install
   cd ..\server     && npm install
   ```
3. `client/.env` is in the repo already. Optional: `cd server` and copy
   `.env.example` to `.env`, fill in DB password and `JWT_SECRET`
   (without it, it uses MySQL user `root` with no password).
4. Database — choose one:
   - **Fresh:** `mysql -u root -p < server/schema.sql`, then copy the two seed images:
     `mkdir server\uploads\banners` and copy `client\public\banners\*.png` into it.
     Create an admin with `createAdmin.js`.
   - **Same data as the old laptop:** see §4.
5. Start as in §1.

## 4. Moving data between laptops (not in git)

Git carries only code. Two things must be copied by hand (USB / Google Drive):

| What | Old laptop | New laptop |
|---|---|---|
| Database | `mysqldump -u root janeev > janeev.sql` | `mysql -u root -e "CREATE DATABASE janeev"` then `mysql -u root janeev < janeev.sql` |
| Uploaded banners | copy folder `server/uploads/` | paste into `server/uploads/` |

Never commit `janeev.sql` — it contains admin passwords, and the GitHub repo is public.

## 5. Continue development with an AI assistant

Project knowledge for AI is in **`docs/HANDOVER.md`** (rules, status, decisions) and
**`docs/ARCHITECTURE.md`**. Both Claude Code and opencode load the handover automatically
when started **inside the `Website` folder** — the repo root, not `client/` or
`server/` (`CLAUDE.md` / `opencode.json` live there).

### Claude Code
```
cd Website
claude
```

### opencode (free)
```
npm install -g opencode-ai      # one time
cd Website
opencode
```
First time: type `/models` and pick a free model. Don't run `/init` (it may overwrite
the project instructions).

opencode keys: `/models` change model · `/new` new chat · `/sessions` old chats ·
`/undo` undo last change · `/exit` quit · `Tab` switch plan (no changes) / build (makes changes).

### What to say

First message in a new chat:
> Read docs/HANDOVER.md and docs/ARCHITECTURE.md, then give me a short summary of the
> project and what is pending. Don't change anything yet.

Examples:
> Do the code changes in docs/DEPLOY.md section 0.
>
> Build the backend for the gallery admin upload the same way banners work
> (ARCHITECTURE.md section 6), then replace the stub in client/src/data/api.js.
>
> Make the Volunteer and Contact forms save into MySQL.
>
> Add bank/UPI details to the Donate page: <details>
>
> On the Home page, change the volunteers stat to 500.
>
> This error appears on the banner page: <paste error>. Fix it.

At the end of every work session:
> Update docs/HANDOVER.md (status section) with what we built or decided today, then
> commit and push.

Tips for free models: one task at a time; use plan mode first for big tasks; commit
before big changes (`git add -A && git commit -m "checkpoint"`); `git checkout .`
undoes uncommitted changes.

## 6. Git branches and daily routine

| Branch | Contains | Used for |
|---|---|---|
| `main` | **Website source only**: `client/`, `server/`, README | Deploying (the VPS pulls this). Never put docs here. |
| `dev`  | Everything: source + `docs/` + AI handover (`CLAUDE.md`, `AGENTS.md`, `opencode.json`) | **All development happens here.** |

Daily work (on `dev`):
```
git checkout dev
git pull            # START of work — get latest from the other laptop
...work...
git add -A
git commit -m "what you changed"
git push            # END of work — so the other laptop gets it
```

Release code to `main` (only `client/` and `server/` are copied, docs stay on `dev`):
```
git checkout main
git pull
git rm -r -q client server
git checkout dev -- client server
git commit -m "Release: what changed"
git push
git checkout dev
```
Then on the VPS: `git pull` + rebuild (see `DEPLOY.md` §8).

Never run `git merge dev` into `main` — that would bring the docs into `main`.
