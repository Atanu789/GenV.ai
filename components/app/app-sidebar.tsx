"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Clapperboard, FolderKanban, Layers3, LogOut, Palette, Plus, Settings, UsersRound } from "lucide-react";
import type { AppUser } from "@/lib/auth/user";
import { cn } from "@/lib/utils";

const primaryNavigation = [
  { label: "Projects", href: "/projects", icon: FolderKanban },
  { label: "Library", href: "/library", icon: Clapperboard },
  { label: "Brand Kit", href: "/brand-kit", icon: Palette },
  { label: "Usage", href: "/usage", icon: BarChart3 },
];

const workspaceNavigation = [
  { label: "Team members", href: "/team", icon: UsersRound },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function AppSidebar({ user }: { user: AppUser }) {
  const pathname = usePathname();
  const initials = user.name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase() || "GV";

  return (
    <aside className="hidden h-screen w-[248px] shrink-0 flex-col border-r border-white/10 bg-[#09090b] lg:flex">
      <Link href="/dashboard" className="flex items-center gap-3 px-6 py-6" aria-label="Frameflow home">
        <span className="grid size-8 place-items-center rounded-md bg-blue-500 text-white"><Layers3 size={18} /></span>
        <span className="text-lg font-semibold tracking-tight">Frameflow</span>
      </Link>
      <div className="px-4 pb-5">
        <button className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-[#16161a] px-3 py-2 text-sm hover:border-white/20" type="button">
          <span className="flex items-center gap-2"><span className="size-5 rounded bg-zinc-600" />{user.workspace}</span>
          <span className="text-zinc-500">v</span>
        </button>
      </div>
      <nav className="flex-1 space-y-1 px-3">
        <Link href="/generate" className="mb-3 flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-500 text-sm font-medium text-white hover:bg-blue-400">
          <Plus size={16} /> Generate
        </Link>
        {primaryNavigation.map(({ label, href, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return <NavLink active={active} href={href} icon={<Icon size={17} />} key={href} label={label} />;
        })}
        <p className="px-3 pt-7 pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Workspace</p>
        {workspaceNavigation.map(({ label, href, icon: Icon }) => <NavLink active={pathname.startsWith(href)} href={href} icon={<Icon size={17} />} key={href} label={label} />)}
      </nav>
      <div className="flex items-center gap-3 border-t border-white/10 p-4">
        <span className="grid size-8 place-items-center rounded-full bg-zinc-700 text-xs font-semibold">{initials}</span>
        <span className="min-w-0 flex-1"><span className="block truncate text-xs font-medium">{user.name}</span><span className="block truncate text-[10px] text-zinc-500">{user.email}</span></span>
        <form action="/auth/sign-out" method="post">
          <button className="rounded-md p-2 text-zinc-500 hover:bg-white/5 hover:text-white" aria-label="Sign out" type="submit">
            <LogOut size={15} />
          </button>
        </form>
      </div>
    </aside>
  );
}

function NavLink({ active, href, icon, label }: { active: boolean; href: string; icon: React.ReactNode; label: string }) {
  return <Link className={cn("flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors", active ? "bg-blue-500/10 font-medium text-blue-400" : "text-zinc-400 hover:bg-white/5 hover:text-white")} href={href}>{icon}{label}</Link>;
}
