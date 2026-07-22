# Key page dependency trees

## / (Landing page)
Entry: `app/page.tsx`

Dependencies:
- `components/landing/landing-page.tsx`
  - `components/ui/button.tsx`
    - `lib/utils.ts`
- `app/globals.css`

Current render branch: `LandingPage` renders a sticky public header, two-column hero and static product frame, three features, three-step workflow, pricing card, and footer.

## /dashboard
Entry: `app/(workspace)/dashboard/page.tsx`

Dependencies:
- `app/(workspace)/layout.tsx`
  - `components/app/app-shell.tsx`
    - `components/app/app-header.tsx`
    - `components/app/app-sidebar.tsx`
- `components/ui/button.tsx`
- `components/ui/card.tsx`
- `components/ui/badge.tsx`

## /generate
Entry: `app/(workspace)/generate/page.tsx`

Dependencies:
- `app/(workspace)/layout.tsx`
  - `components/app/app-shell.tsx`
- `components/generator/generator-studio.tsx`
  - `components/ui/button.tsx`
  - `components/ui/card.tsx`
- `app/globals.css`
