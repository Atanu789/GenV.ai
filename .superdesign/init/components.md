# Shared UI components

## `components/ui/button.tsx` — Button
Reusable primary, secondary, ghost, and danger action button.

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50", { variants: { variant: { primary: "bg-blue-500 text-white hover:bg-blue-400", secondary: "border border-white/10 bg-[#16161a] text-zinc-100 hover:border-white/20 hover:bg-[#1c1c21]", ghost: "text-zinc-400 hover:bg-white/5 hover:text-white", danger: "bg-red-500 text-white hover:bg-red-400" }, size: { sm: "h-8 px-3 text-xs", md: "h-10 px-4", lg: "h-12 px-5" } }, defaultVariants: { variant: "primary", size: "md" } });

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}
export function Button({ className, variant, size, ...props }: ButtonProps) { return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />; }
```

## `components/ui/card.tsx` — Card
Dark raised surface with a light border.

```tsx
import { cn } from "@/lib/utils";
export function Card({ className, children }: React.PropsWithChildren<{ className?: string }>) { return <section className={cn("rounded-xl border border-white/10 bg-[#111113]", className)}>{children}</section>; }
```

## `components/ui/badge.tsx` — Badge
Status badge with accessible visual status colors.

```tsx
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const badgeVariants = cva("inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-medium", { variants: { status: { DRAFT: "border-white/10 bg-white/5 text-zinc-400", QUEUED: "border-amber-400/20 bg-amber-400/10 text-amber-300", PROCESSING: "border-blue-400/20 bg-blue-400/10 text-blue-300", READY: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300", FAILED: "border-red-400/20 bg-red-400/10 text-red-300", default: "border-white/10 bg-white/5 text-zinc-400" } }, defaultVariants: { status: "default" } });
export function Badge({ className, status, children }: React.PropsWithChildren<VariantProps<typeof badgeVariants> & { className?: string }>) { return <span className={cn(badgeVariants({ status }), className)}>{children}</span>; }
```
