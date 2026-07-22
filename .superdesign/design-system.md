# Frameflow design system

## Product and audience

Frameflow is a professional AI talking-avatar video workspace for marketing, enablement, and creative teams. It needs to communicate control, speed, and trust—never gimmicky “AI magic.” The primary journey is: create a project, write or paste a long script, select an avatar / voice / background, generate asynchronously, follow clear stage-by-stage progress, review the finished video, and download it.

Primary surfaces: conversion-focused landing page; signed-in dashboard with project library and usage status; focused video generator/editor; project detail and video review states; billing and settings. The initial design draft should show the generator workspace at desktop width, including the signed-in product shell, and may include a compact landing-page preview strip only if it supports the product story.

## Direction

Use the high-contrast, Swiss-inspired clarity of the selected library prompt as a structural influence only: decisive typography, precise rules, quiet composition, and generous whitespace. Adapt it fully to a dark professional SaaS. Do not use the source prompt's off-white palette, echo type effect, decorative editoral treatments, gradients, or high-fashion imagery.

The visual reference is the restraint of Linear, Vercel, OpenAI, and Raycast: dense enough for expert work, calm enough for a first-time creator. Avoid flashy gradients, oversized glass panels, purple neon, busy background graphics, and fake analytics.

## Tokens

- Font: Inter or Geist, system fallback. Use a single sans-serif family. Headings use weight 600–700 and tight but readable tracking; body 400–500.
- Canvas: `#09090B`; elevated navigation `rgba(9,9,11,.78)` with 16px backdrop blur.
- Surfaces: `#111113` (base card), `#16161A` (hover/elevated), `#1C1C21` (active input).
- Borders: `rgba(255,255,255,.09)` default, `rgba(255,255,255,.15)` hover.
- Text: `#FAFAFA` primary, `#A1A1AA` secondary, `#71717A` muted.
- Accent: `#3B82F6` / `#60A5FA` for action, selection, focus; no gradients. Success `#34D399`; warning `#FBBF24`; error `#F87171`.
- Radius: controls 8px, cards 12px, dialog/major preview 16px. Do not use extreme pills except compact status tags or avatars.
- Shadows: understated, mostly borders; floating menus only `0 18px 48px rgba(0,0,0,.35)`.
- Spacing: 4px base grid. Product shell uses 24px desktop page padding, 16px within cards, 12px control gaps.

## Product shell

- Left sidebar: 248px desktop; logo at top, workspace switcher, nav with Projects active, Generate as a strong blue action, then Library, Brand Kit, Usage; bottom user/account row. It is independently scrollable and collapses at tablet.
- Top bar: 64px; breadcrumb or current project name left; command search hint `⌘ K`, notification icon, avatar, and usage/credit context right. A subtle bottom border and blur make it distinct without feeling glossy.
- Main content max-width is fluid; preserve a clear content hierarchy. Use a 12-column grid on desktop and stack intelligently on smaller screens.
- Keyboard affordances should be visible where helpful: `⌘ Enter` generates; `⌘ K` opens command palette.

## Generator workspace

- Header: compact breadcrumb “Projects / Product launch video,” editable project title, “Saved just now” confirmation, and actions for share / overflow.
- Main left column (about 7/12): large script editor card with a labelled toolbar, character count, estimated duration, autosave state, and a comfortable long-form text area. Show normal, focused, and empty/content-ready states through design cues—not mock controls.
- Main right column (about 5/12): an “Output” card with 16:9 video canvas, a neutral avatar preview, duration / resolution metadata, and an empty-ready preview. Under it, a vertical, compact configuration stack: Avatar, Voice, Background, subtitles switch, 1080p selector.
- Bottom action area: clear blue `Generate video` button with command shortcut, time estimate and credit cost; non-blocking queue/progress card shows distinct stages `Queued → Voice → Avatar → Render → Upload` and a readable activity log. Make current state visually explicit.
- Selector controls should look like durable app controls: thumbnail/avatar + label + secondary metadata + chevron. Use tasteful generic placeholder imagery, not a real person's likeness.

## Supporting patterns

- Dashboard: metric cards for project count, storage, remaining credits, and queue status; recent projects table with thumbnail, title, status, duration, created date, and overflow; approachable empty and skeleton states.
- Status labels use restrained tinted backgrounds with an icon/dot: Draft, Queued, Processing, Ready, Failed.
- Use accessible 44px minimum touch targets, obvious focus rings, descriptive labels, high contrast, and status that is never color-only.
- Motion: 160–220ms ease-out for hover/focus, fade/slide only for panels, progress changes and skeleton shimmer. Respect reduced motion.

## Landing page

- Landing page uses the same token system. It has a sparse nav, strong concise hero, supporting generator/product frame, feature grid, a three-step process, pricing, trustworthy testimonials, FAQ, and dense footer.
- Keep copy concrete: “Create polished avatar videos from a script.” No generative-AI hype. Primary CTA is `Start creating`; secondary is `Watch demo`.
- Prefer a clean product visualization over decorative images. No hero gradient.

## Implementation constraints

The UI should map cleanly to reusable React + TypeScript + Tailwind components: Button, IconButton, Card, Badge, Progress, Tooltip, Dialog, Select, Switch, DataTable, Skeleton, EmptyState, AppSidebar, AppHeader, ScriptEditor, MediaSelector, GenerationProgress, and VideoPreview. Avoid visual decisions that cannot be represented accessibly with semantic HTML.
