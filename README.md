# GenV.ai

GenV.ai creates real talking-avatar videos through HeyGen. The app uses Gmail magic-link authentication, loads avatars and voices from the connected HeyGen account, submits the chosen script/background/resolution/subtitles to HeyGen, polls the provider job, and downloads the finished MP4 through an authenticated route.

## Run locally

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`, sign in with a magic link, then open **New video**. The studio loads real HeyGen choices after `HEYGEN_API_KEY` is configured.

## Required for real generation

```env
HEYGEN_API_KEY=your_heygen_api_key
```

No provider key is exposed to the browser. A real render consumes HeyGen provider credits. Your plan controls the avatars, voices, queue speed, and whether 4K is available.

## Current persistence boundary

The current runnable build keeps project and job records in memory, so do not restart the Next.js server while a render is running. The output itself is a real HeyGen-hosted MP4. Connect the existing Prisma schema to PostgreSQL/Supabase before deploying so projects and job history survive restarts.

## Commands

```powershell
npm run typecheck
npm run lint
npm run build
npm run db:generate
npm run db:migrate
```

See [environment setup](docs/ENV_SETUP.md) and [architecture](docs/ARCHITECTURE.md).
