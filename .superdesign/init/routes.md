# Route map

| URL | Entry | Layout | Summary |
|---|---|---|---|
| `/` | `app/page.tsx` → `components/landing/landing-page.tsx` | Root | Public conversion landing page with hero, product frame, features, workflow, pricing, footer. |
| `/dashboard` | `app/(workspace)/dashboard/page.tsx` | `app/(workspace)/layout.tsx` | Dashboard metrics and recent projects table. |
| `/projects` | `app/(workspace)/projects/page.tsx` | Workspace | Project library table and filters. |
| `/projects/[projectId]` | `app/(workspace)/projects/[projectId]/page.tsx` | Workspace | Project editor. |
| `/generate` | `app/(workspace)/generate/page.tsx` | Workspace | Talking-avatar video generator. |
| `/[section]` | `app/(workspace)/[section]/page.tsx` | Workspace | Placeholder for supporting sections. |
