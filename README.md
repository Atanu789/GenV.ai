# Frameflow

Frameflow is a dark, production-oriented UI and service scaffold for AI talking-avatar video generation. It includes a responsive landing page, dashboard, project library, interactive generator, versioned APIs, validation, provider boundaries, a PostgreSQL schema, and deployment documentation.

## Run locally

```bash
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:3000`. The app uses in-memory data and mock provider seams in development, so no third-party credentials are required to explore the UI. Generated-progress is intentionally simulated in the browser until a real worker is connected.

## Commands

```bash
npm run typecheck
npm run lint
npm run build
npm run db:generate
npm run db:migrate
```

## Production integration checklist

1. Configure Clerk and replace the development user boundary.
2. Configure PostgreSQL and Redis, then bind Prisma repositories and BullMQ queue adapters in `lib/container.ts`.
3. Configure ElevenLabs, HeyGen, an S3-compatible bucket, and a dedicated worker process with FFmpeg.
4. Set rate limiting, CSRF protection, secure cookies, audit logging, Sentry, and outbound notification providers.
5. Run `docker compose up --build` behind Nginx after configuring `.env`.

See [architecture documentation](docs/ARCHITECTURE.md) for the request and worker flow.
