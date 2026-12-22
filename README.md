# जाणीव फाउंडेशन — Website

Website for Janeev Foundation (Ratnagiri). Public content is in Marathi.

```
client/   frontend — React + Vite + Tailwind
server/   backend  — Node/Express + MySQL API (homepage banners, admin panel)
```

## Development

MySQL running, then two terminals:

```
cd client && npm install && npm run dev    # frontend  http://localhost:5173
cd server && npm install && npm run dev    # API       http://localhost:4000
```

Database setup and API details: `server/README.md`.

## Production build

```
cd client && npm ci && npm run build       # -> client/dist/ (static files)
cd server && npm ci --omit=dev             # run with pm2: pm2 start index.js --name janeev-api
```
