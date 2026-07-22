# GenV.ai Environment Setup

The app now uses custom Gmail SMTP magic-link authentication.

Use `.env.local` for local Next.js development. Keep `.env` with the same values for Prisma and other local commands.

## Required for magic-link login

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXTAUTH_URL=http://localhost:3000
NODE_ENV=development

NEXTAUTH_SECRET=your_32_plus_character_secret
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_gmail_app_password
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_FROM=GenV.ai <your_gmail_address@gmail.com>
```

`EMAIL_SERVER_HOST` can be omitted because the code defaults to `smtp.gmail.com`, but keeping it explicit is clearer.

Generate a fresh `NEXTAUTH_SECRET`:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## Gmail app password

Use a Gmail App Password, not your normal Gmail password.

1. Open your Google Account.
2. Enable 2-Step Verification.
3. Go to App Passwords.
4. Create an app password for Mail.
5. Paste that 16-character password into `EMAIL_PASS`.

If the password was ever pasted into chat or a public place, revoke it and create a new one.

## Optional database values

These are not needed for login. They are for Supabase/Postgres persistence later.

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@YOUR_HOST:5432/postgres?sslmode=require"
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Do not put `SUPABASE_SERVICE_ROLE_KEY` in any `NEXT_PUBLIC_` variable.

## Real HeyGen generation

This is required for avatar/video generation:

```env
HEYGEN_API_KEY=
```

Create the key in the HeyGen developer dashboard, put it only in `.env.local`, and restart `npm run dev`. GenV.ai uses HeyGen v3 to load real avatar looks and voices, then creates the final MP4 with the selected color background, subtitles, and resolution. Each render consumes HeyGen credits; 4K requires a plan that supports it.

`ELEVENLABS_API_KEY` is not used by the current direct HeyGen render path. Keep it empty unless we add an optional separate ElevenLabs-audio upload flow later.

## Optional persistence/storage values

These are not required to test a real HeyGen render locally:

```env
ELEVENLABS_API_KEY=
S3_ENDPOINT=
S3_REGION=us-east-1
S3_BUCKET=frameflow
S3_ACCESS_KEY_ID=
S3_SECRET_ACCESS_KEY=
REDIS_URL=redis://localhost:6379
SENTRY_DSN=
```

## Test login

Restart the app after editing env:

```powershell
npm run dev
```

Open:

```text
http://localhost:3000/login
```

Enter your Gmail address. The app sends a styled magic-link email from the Gmail account in `EMAIL_USER`.

After clicking the email button, you should land on:

```text
http://localhost:3000/dashboard
```

Authentication and HeyGen video generation are real. Project and job records are currently in memory, so keep `npm run dev` running until the render is complete and you download the MP4. Connect PostgreSQL/Supabase before deployment to retain jobs across restarts.
