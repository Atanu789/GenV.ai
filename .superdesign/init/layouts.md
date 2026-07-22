# Shared layouts

## `app/layout.tsx` — Root document

```tsx
import type { Metadata } from "next";
import "@/app/globals.css";
import { QueryProvider } from "@/components/query-provider";
export const metadata: Metadata = { title: { default: "Frameflow", template: "%s · Frameflow" }, description: "Create polished talking-avatar videos from a script." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body><QueryProvider>{children}</QueryProvider></body></html>; }
```

## `components/app/app-shell.tsx` — Signed-in application shell

```tsx
import { AppHeader } from "@/components/app/app-header";
import { AppSidebar } from "@/components/app/app-sidebar";
export function AppShell({ children }: { children: React.ReactNode }) { return <div className="flex min-h-screen bg-[#09090b]"><AppSidebar /><div className="flex min-w-0 flex-1 flex-col"><AppHeader /><main className="flex-1 overflow-x-hidden">{children}</main></div></div>; }
```

## `components/app/app-header.tsx` — Workspace header

```tsx
"use client";
import { Bell, Command, Menu, Search } from "lucide-react";
import { usePathname } from "next/navigation";
const labels: Record<string, string> = { "/dashboard": "Overview", "/projects": "Projects", "/generate": "Create video" };
export function AppHeader() { const pathname = usePathname(); const title = Object.entries(labels).find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? "Frameflow"; return <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-[#09090b]/80 px-4 backdrop-blur-xl sm:px-6"><div className="flex items-center gap-3"><button className="rounded-lg p-2 text-zinc-400 hover:bg-white/5 hover:text-white lg:hidden" aria-label="Open navigation"><Menu size={18} /></button><span className="text-sm font-medium">{title}</span></div><div className="flex items-center gap-3 sm:gap-5"><button className="hidden items-center gap-2 rounded-md border border-white/10 bg-[#16161a] px-3 py-1.5 text-xs text-zinc-500 sm:flex" type="button"><Search size={14} />Search<span className="ml-4 rounded border border-white/10 bg-white/5 px-1 text-[10px]"><Command size={10} className="inline" /> K</span></button><button className="relative text-zinc-400 hover:text-white" aria-label="Notifications"><Bell size={18} /><span className="absolute -right-1 -top-1 size-1.5 rounded-full bg-blue-400" /></button><span className="hidden text-xs text-zinc-500 sm:inline">Credits: <strong className="font-medium text-zinc-100">12,480</strong></span></div></header>; }
```

## `components/app/app-sidebar.tsx` — Workspace navigation

```tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Clapperboard, FolderKanban, Layers3, Palette, Plus, Settings, UsersRound } from "lucide-react";
import { currentUser } from "@/lib/data";
import { cn } from "@/lib/utils";
const primaryNavigation = [{ label: "Projects", href: "/projects", icon: FolderKanban }, { label: "Library", href: "/library", icon: Clapperboard }, { label: "Brand Kit", href: "/brand-kit", icon: Palette }, { label: "Usage", href: "/usage", icon: BarChart3 }];
const workspaceNavigation = [{ label: "Team members", href: "/team", icon: UsersRound }, { label: "Settings", href: "/settings", icon: Settings }];
export function AppSidebar() { const pathname = usePathname(); return <aside className="hidden h-screen w-[248px] shrink-0 flex-col border-r border-white/10 bg-[#09090b] lg:flex"><Link href="/dashboard" className="flex items-center gap-3 px-6 py-6" aria-label="Frameflow home"><span className="grid size-8 place-items-center rounded-md bg-blue-500 text-white"><Layers3 size={18} /></span><span className="text-lg font-semibold tracking-tight">Frameflow</span></Link><nav className="flex-1 space-y-1 px-3"><Link href="/generate" className="mb-3 flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-500 text-sm font-medium text-white hover:bg-blue-400"><Plus size={16} /> Generate</Link>{primaryNavigation.map(({ label, href, icon: Icon }) => <NavLink active={pathname.startsWith(href)} href={href} icon={<Icon size={17} />} key={href} label={label} />)}<p className="px-3 pt-7 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Workspace</p>{workspaceNavigation.map(({ label, href, icon: Icon }) => <NavLink active={pathname.startsWith(href)} href={href} icon={<Icon size={17} />} key={href} label={label} />)}</nav><button className="flex items-center gap-3 border-t border-white/10 p-4 text-left hover:bg-white/[0.02]" type="button"><span className="grid size-8 place-items-center rounded-full bg-zinc-700 text-xs font-semibold">DS</span><span className="min-w-0 flex-1"><span className="block truncate text-xs font-medium">{currentUser.name}</span><span className="block truncate text-[10px] text-zinc-500">{currentUser.email}</span></span></button></aside>; }
function NavLink({ active, href, icon, label }: { active: boolean; href: string; icon: React.ReactNode; label: string }) { return <Link className={cn("flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors", active ? "bg-blue-500/10 font-medium text-blue-400" : "text-zinc-400 hover:bg-white/5 hover:text-white")} href={href}>{icon}{label}</Link>; }
```
