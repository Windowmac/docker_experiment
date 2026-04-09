# Snip — URL Shortener

A full-stack URL shortener with live click analytics, built to demonstrate a
production-style Docker Compose setup.

## What it does

- Paste any URL → get a short link (`/s/<6-char-slug>`)
- Clicking the short link redirects to the original URL and increments a click counter
- The links table auto-refreshes every 5 seconds to show live click counts

## Stack

| Layer     | Technology       | Purpose                         |
|-----------|------------------|---------------------------------|
| Frontend  | Next.js 16 (RSC) | UI, routing, API routes         |
| Language  | TypeScript       | End-to-end type safety          |
| Database  | PostgreSQL 16    | Persistent link storage         |
| Cache     | Redis 7          | Per-slug click counters         |
| Styling   | Tailwind CSS 4   | Dark-mode utility CSS           |
| Container | Docker + Compose | Orchestration & reproducibility |

## Docker architecture

```
┌─────────────────── snip-net (bridge) ───────────────────────┐
│                                                              │
│  ┌──────────────┐    ┌───────────────┐   ┌─────────────┐   │
│  │  app :3000   │───▶│ postgres:5432 │   │ redis:6379  │   │
│  │  (Next.js)   │    │  (pgdata ⬛)  │   │ (rdata ⬛)  │   │
│  └──────────────┘    └───────────────┘   └─────────────┘   │
│         ▲                                                    │
└─────────┼────────────────────────────────────────────────────┘
          │ :3000
       browser
```

- **Named volumes** (`postgres_data`, `redis_data`) — data survives `docker compose down`
- **Health checks** on both backing services — the app only starts once they're ready
- **Non-root user** (`nextjs:nodejs`) inside the app container
- **Multi-stage Dockerfile** — final image contains only the standalone server (~160 MB vs ~1 GB)

## Running locally

**Prerequisites:** Docker Desktop (or Docker Engine + Compose v2)

```bash
# Clone and enter the project
git clone <repo-url>
cd docker-experiment

# Build and start all three services
docker compose up --build

# Open the app
open http://localhost:3000
```

To stop and remove containers (volumes are preserved):

```bash
docker compose down
```

To also wipe the volumes (fresh database):

```bash
docker compose down -v
```

## Project structure

```
.
├── app/
│   ├── components/
│   │   ├── ShortenForm.tsx   # Client component — URL input & result
│   │   └── LinksTable.tsx    # Client component — live-updating link list
│   ├── api/
│   │   ├── shorten/route.ts  # POST  /api/shorten → create short link
│   │   └── links/route.ts    # GET   /api/links   → list all links + clicks
│   ├── s/[slug]/route.ts     # GET   /s/:slug     → redirect + increment click
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   ├── db.ts                 # PostgreSQL pool + schema init
│   └── redis.ts              # ioredis singleton
├── instrumentation.ts        # Runs initDb() on server startup
├── Dockerfile                # 3-stage build: deps → builder → runner
├── docker-compose.yml        # app + postgres + redis
└── .dockerignore
```
