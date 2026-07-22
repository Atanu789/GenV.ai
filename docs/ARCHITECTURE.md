# Architecture

Frameflow separates transport, business logic, persistence, and provider integration so that a commercial API can be replaced without changing the generation use case.

```
Route handler → service → repository / queue → worker → provider adapters → storage
```

## Current implementation

- `app/api/v1/*` contains thin versioned HTTP handlers with validation and response shaping only.
- `lib/services` owns application rules such as script validation and generation job creation.
- `lib/repositories` exposes persistence contracts. The runnable development build uses in-memory adapters; `prisma/schema.prisma` defines the production PostgreSQL model to replace them.
- `lib/providers` defines voice and avatar interfaces. Mock providers keep local development safe; `ElevenLabsVoiceProvider` and `HeyGenAvatarProvider` are intentional integration seams.
- The UI runs an optimistic stage display after `/api/v1/generations` accepts a job. Production status polling should read the persisted job written by the worker.

## Production queue flow

1. API validates and persists a project and `Job` record.
2. API enqueues `video.generate` on BullMQ with a stable idempotency key.
3. Worker claims the job and emits structured `JobLog` records.
4. Worker synthesizes voice, requests avatar rendering, creates subtitles, runs FFmpeg composition, uploads to S3-compatible storage, and creates `GeneratedVideo`.
5. Worker marks the job completed and sends in-app, email, and browser notifications.
6. BullMQ retries transient jobs with exponential backoff and moves terminal failures to a dead-letter queue.

## Authentication and authorization

The included demo uses a fixed development user in `lib/data.ts` so it can be run without external credentials. Before deployment, replace that boundary with Clerk's server-side user/session access, scope every repository query by authenticated workspace/user, and enforce role checks at service boundaries. Never trust a user id supplied from the client.

## Observability

- `/api/health` is designed for load balancer health checks.
- Add JSON structured logging with `requestId`, `userId`, `projectId`, and `jobId` at each boundary.
- Send server/worker exceptions to an error tracker and export queue depth, job latency, provider latency, storage bytes, and credit consumption as metrics.
