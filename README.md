# जाणीव फाउंडेशन — Website

Website for Janeev Foundation (Ratnagiri). Public content is in Marathi.

```
client/   frontend — React + Vite + Tailwind
server/   backend  — Node/Express + MySQL API (homepage banners, admin panel)
docs/     documentation
```

## Quick start (development)

MySQL running, then two terminals:

```
cd client && npm install && npm run dev    # frontend  http://localhost:5173
cd server && npm install && npm run dev    # API       http://localhost:4000
```

## Documentation (`docs/`)

| Doc | For |
|---|---|
| [HELP.md](docs/HELP.md) | Running the project, new-laptop setup, using Claude / opencode |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | Architecture, folders, routes, API, database, features |
| [HANDOVER.md](docs/HANDOVER.md) | AI assistant handover: rules, client decisions, current status |
| [DEPLOY.md](docs/DEPLOY.md) | Production deployment on the VPS (Nginx + pm2 + MySQL + backups) |
