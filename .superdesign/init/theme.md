# Theme

## Compact token summary

- Framework: Next.js App Router + React 19 + TypeScript.
- Styling: Tailwind CSS v4 utility classes plus CSS variables; custom component primitives using CVA.
- Font: Arial, Helvetica, sans-serif currently; visual intent is clean system/Inter-like sans.
- Canvas `#09090B`; surface `#111113`; raised surface `#16161A`; active `#1C1C21`.
- Text `#FAFAFA`; muted `#A1A1AA`; secondary `#71717A`; border `rgba(255,255,255,.09)`.
- Accent blue `#3B82F6`, hover `#60A5FA`; success emerald, warning amber, failure red.
- Cards radius 12px; buttons radius 8px; major preview 16px. 4px spacing grid.
- Motion: 220ms ease-out entrance translate/fade; UI transitions use Tailwind `transition-colors`. Respect `prefers-reduced-motion`.
- Responsive: Tailwind `sm` at 640px, `md` at 768px, `lg` at 1024px, `xl` at 1280px.

## Raw `app/globals.css`

```css
@import "tailwindcss";
:root { --canvas: #09090b; --surface: #111113; --surface-raised: #16161a; --surface-active: #1c1c21; --border: rgba(255, 255, 255, 0.09); --text: #fafafa; --muted: #a1a1aa; --blue: #3b82f6; }
* { border-color: var(--border); }
html { background: var(--canvas); }
body { min-height: 100vh; background: var(--canvas); color: var(--text); font-family: Arial, Helvetica, sans-serif; -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
::selection { background: rgba(59, 130, 246, 0.35); color: white; }
button, a, input, select, textarea { outline-offset: 3px; }
button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 2px solid #60a5fa; }
@media (prefers-reduced-motion: no-preference) { .animate-enter { animation: enter 220ms ease-out both; } @keyframes enter { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } } }
```
