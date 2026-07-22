# Extractable components

## AppSidebar
- Source: `components/app/app-sidebar.tsx`
- Category: layout
- Description: Persistent signed-in navigation with workspace identity and account row.
- Extractable props: `activeItem` (string, default: `projects`), `generateHref` (string, default: `#`).
- Hardcoded: Frameflow mark, navigation labels, icons, CSS classes.

## AppHeader
- Source: `components/app/app-header.tsx`
- Category: layout
- Description: Compact workspace header with search, notification, and credit context.
- Extractable props: `pageTitle` (string, default: `Overview`), `creditCount` (string, default: `12,480`).
- Hardcoded: search affordance and icon choices.

## Button
- Source: `components/ui/button.tsx`
- Category: basic
- Description: Branded action button with primary, secondary, ghost, and danger variants.
- Extractable props: `isDisabled` (boolean, default: false).
- Hardcoded: styling and transition behavior.

## Card
- Source: `components/ui/card.tsx`
- Category: basic
- Description: Reusable dark elevated surface.
- Extractable props: none.
- Hardcoded: 12px radius, surface, and border styles.

## LandingPage
- Source: `components/landing/landing-page.tsx`
- Category: layout
- Description: Public navigation, hero, product preview, feature, workflow, pricing, and footer composition.
- Extractable props: `primaryHref` (string, default: `/generate`), `signInHref` (string, default: `/dashboard`).
- Hardcoded: product copy, icons, CSS classes.
