# Deployment plan — BigRock VPS (NVMe 4: 4 GB RAM, 100 GB NVMe), Ubuntu

Target: one VPS runs everything. Nginx serves the built React site and forwards
`/api` and `/uploads` to the Node API on port 4000 (not open to the internet).
MySQL is reachable only from the VPS itself.

```
Browser ──HTTPS──> Nginx :443 ─┬─ /            -> /var/www/janeev/Website/client/dist (static React build)
                               ├─ /api/*       -> http://127.0.0.1:4000
                               └─ /uploads/*   -> http://127.0.0.1:4000
                                                   Node (pm2) ──> MySQL 127.0.0.1:3306
```

Replace `example.org` below with the real domain.

---

## 0. Code changes required BEFORE deploying

1. **API URL (must fix).** `client/src/utils/apiBase.js` builds `https://<host>:4000`.
   On the live site that breaks: port 4000 is closed and has no HTTPS. In production
   the API must be on the same origin through Nginx:
   ```js
   export const getApiBase = () => {
     if (import.meta.env.PROD) return ''   // live site: same origin, Nginx proxies /api and /uploads
     if (typeof window === 'undefined') return ''
     return `${window.location.protocol}//${window.location.hostname}:${API_PORT}`
   }
   ```
   (`npm run dev` keeps working as before.)
2. **Bind API to localhost** in `server/index.js`: `app.listen(PORT, '127.0.0.1', ...)`.
   The firewall also blocks 4000; this is a second layer.
3. **Forms are stubs.** Volunteer and Contact forms show success but save nothing.
   Either build the backend for them, or hide/replace them with phone/WhatsApp/email
   before go-live, so nobody's submission is silently lost.
4. **Admin login has no brute-force protection** and passwords are plain text
   (client's choice). Rate-limit the login in Nginx (section 6) and use a long admin
   password.
5. Compress big photos in `client/src/assets/images/` (5.6 MB folder) — faster on Indian mobile networks.
6. Commit and push everything to GitHub (`origin` = github.com/Sanket-95/janeev-foundation).
   The repo is currently **public** — never commit `server/.env`, DB dumps,
   server IPs/passwords or `server/uploads/`. (Consider making it private on GitHub.)

---

## 1. Server basics (as root, first login)

```bash
apt update && apt -y upgrade
timedatectl set-timezone Asia/Kolkata
adduser deploy && usermod -aG sudo deploy
# copy your SSH public key to deploy, then from your PC: ssh-copy-id deploy@<VPS-IP>
```
In `/etc/ssh/sshd_config`: `PermitRootLogin no`, `PasswordAuthentication no`
(test key login in a SECOND window first!), then `systemctl restart ssh`.

```bash
ufw allow OpenSSH && ufw allow 'Nginx Full' && ufw enable    # only 22, 80, 443 open
apt -y install fail2ban unattended-upgrades git nginx
dpkg-reconfigure -plow unattended-upgrades
```

## 2. Node.js (same major version as dev PC: 24) + pm2

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt -y install nodejs
sudo npm i -g pm2
```

## 3. MySQL

```bash
sudo apt -y install mysql-server
sudo mysql_secure_installation
sudo mysql
```
```sql
CREATE DATABASE janeev CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'janeev'@'localhost' IDENTIFIED BY '<long-random-password>';
GRANT ALL PRIVILEGES ON janeev.* TO 'janeev'@'localhost';
```
Default Ubuntu MySQL listens on 127.0.0.1 only — keep it that way.
Move data: on the PC `mysqldump -u root janeev > janeev.sql`, copy to the VPS,
`mysql -u janeev -p janeev < janeev.sql` (or load `schema.sql` for a fresh start).

## 4. Code + build

```bash
sudo mkdir -p /var/www/janeev && sudo chown deploy: /var/www/janeev
cd /var/www/janeev && git clone -b main https://github.com/Sanket-95/janeev-foundation.git Website   # main = source only

cd Website/client
nano .env            # VITE_WHATSAPP_NUMBER=... (baked into the build at build time)
npm ci && npm run build          # -> client/dist/

cd ../server
cp .env.example .env && nano .env
#   DB_HOST=127.0.0.1  DB_USER=janeev  DB_PASSWORD=...  DB_NAME=janeev  PORT=4000
#   JWT_SECRET=<output of: openssl rand -hex 48>
chmod 600 .env
npm ci --omit=dev
mkdir -p uploads/banners      # copy existing uploaded banners here from the PC (scp)
node scripts/createAdmin.js <admin> <long-password> admin
pm2 start index.js --name janeev-api
pm2 startup     # run the command it prints
pm2 save
```

## 5. Domain

At the domain registrar: `A` record `example.org` and `www` -> VPS IP.

## 6. Nginx — `/etc/nginx/sites-available/janeev`

```nginx
limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;

server {
    listen 80;
    server_name example.org www.example.org;

    root /var/www/janeev/Website/client/dist;
    index index.html;
    client_max_body_size 10m;          # banner uploads are up to 5 MB

    location /api/auth/login {
        limit_req zone=login burst=5 nodelay;
        proxy_pass http://127.0.0.1:4000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    location /api/ {
        proxy_pass http://127.0.0.1:4000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    location /uploads/ {
        proxy_pass http://127.0.0.1:4000;
        expires 7d;
    }
    location /assets/ {                # Vite hashed files -> cache long
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    location / {
        try_files $uri $uri/ /index.html;   # React Router: /about, /admin, ... on refresh
    }

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml;
}
```
```bash
sudo ln -s /etc/nginx/sites-available/janeev /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
sudo apt -y install certbot python3-certbot-nginx
sudo certbot --nginx -d example.org -d www.example.org   # HTTPS + auto-renew
```

## 7. Backups (instead of Acronis)

Two things hold data that exists nowhere else: the **MySQL database** and
**`server/uploads/`** (uploaded banner images). Code is on GitHub.

`/home/deploy/backup.sh`:
```bash
#!/bin/bash
set -e
D=/home/deploy/backups; TS=$(date +%F)
mkdir -p $D
mysqldump --single-transaction janeev | gzip > $D/db-$TS.sql.gz
tar czf $D/uploads-$TS.tar.gz -C /var/www/janeev/Website/server uploads
find $D -type f -mtime +14 -delete                 # keep 14 days locally
rclone copy $D gdrive:janeev-backups               # offsite copy to Google Drive
```
`chmod +x /home/deploy/backup.sh`

DB login for mysqldump — create `~/.my.cnf` and `chmod 600 ~/.my.cnf`:
```
[mysqldump]
user=janeev
password=<db password>
```

### Connect Google Drive (one time) — rclone

Nothing exists on Google Drive until you do this. Uses a free Google account (15 GB).

1. On the VPS: `sudo -v ; curl https://rclone.org/install.sh | sudo bash`
2. On your Windows PC: download rclone from https://rclone.org/downloads/ and unzip
   (needed only once, because the VPS has no web browser for the Google login).
3. On the VPS run `rclone config` and answer:
   - `n` (new remote) -> name: `gdrive`
   - Storage: choose **Google Drive** (`drive`)
   - client_id / client_secret: press Enter (blank)
   - scope: `1` (full access)
   - service_account_file: Enter (blank); Edit advanced config: `n`
   - **Use web browser to automatically authenticate? -> `n`**
   - It prints a command like `rclone authorize "drive" "eyJ..."`.
4. On the Windows PC, in the unzipped rclone folder, run that exact command. The
   browser opens -> log in to Google -> Allow. The PC terminal prints a token.
5. Paste that token back into the VPS prompt. Shared drive: `n`. Then `y` (keep), `q` (quit).
6. Test: `rclone mkdir gdrive:janeev-backups && rclone ls gdrive:` — the folder
   `janeev-backups` now appears in Google Drive in the browser.
7. Run the backup once by hand: `/home/deploy/backup.sh`, then check Google Drive:
   `db-<date>.sql.gz` and `uploads-<date>.tar.gz` should be there.

Note: `rclone copy` only adds files to Drive; old files deleted on the VPS stay on
Drive. Clean old ones on Drive occasionally, or add
`rclone delete gdrive:janeev-backups --min-age 30d` at the end of the script.

### Schedule it

Cron (`crontab -e`): `30 2 * * * /home/deploy/backup.sh >> /home/deploy/backup.log 2>&1`
(runs every night at 2:30 AM India time.) Check `backup.log` after the first night.

**Test a restore once** onto your PC — an untested backup is not a backup:
`gunzip db-<date>.sql.gz`, create an empty database `janeev_test`, then
`mysql -u root janeev_test < db-<date>.sql` and check the tables have data.

## 8. Updating the site later

```bash
cd /var/www/janeev/Website && git pull origin main
cd client && npm ci && npm run build && cd ..             # if frontend changed
cd server && npm ci --omit=dev && pm2 restart janeev-api  # if backend changed
```

## 9. Go-live checklist

- [ ] apiBase fix deployed; homepage banners load over HTTPS
- [ ] Refresh on `/about` and `/admin` works (no 404)
- [ ] Admin login works; banner upload/toggle/delete works
- [ ] `http://<VPS-IP>:4000` and port 3306 NOT reachable from outside
- [ ] Volunteer/Contact forms either save for real or are hidden
- [ ] Backup ran once, files visible offsite, restore tested
- [ ] `pm2 status` shows janeev-api online after a VPS reboot
