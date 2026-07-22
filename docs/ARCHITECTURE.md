# Architecture

GenV.ai uses a server-only HeyGen adapter for real avatar video generation.

```text
Studio → GenV API → HeyGen v3 → provider render → authenticated MP4 download
                 ↘ in-memory project/job state (development)
```

## Current implementation

- Gmail SMTP magic links authenticate the user and scope every project/job lookup to that user.
- `GET /api/v1/catalog` fetches the real HeyGen v3 avatar-look and voice catalogs; the API key stays on the server.
- `POST /api/v1/generations` submits a `v3/videos` HeyGen job with the selected avatar, voice, color background, subtitles, and resolution.
- `GET /api/v1/generations/:id` polls HeyGen `v3/videos/:id` and returns the real provider state.
- `GET /api/v1/generations/:id/download` proxies the completed provider MP4 as a browser download without exposing an unauthenticated app route.
- Development project/job repositories are in memory. They are real user-scoped state but are cleared when the Node server restarts.

## Production next step

Bind the existing Prisma schema to PostgreSQL (for example Supabase Postgres) and replace the in-memory repository bindings in `lib/container.ts`. Persist the HeyGen video ID and job state, then add a webhook endpoint or worker to process provider completion events. That makes generation history survive deploys and restarts.
