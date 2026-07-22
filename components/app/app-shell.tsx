import { AppHeader } from "@/components/app/app-header";
import { AppSidebar } from "@/components/app/app-sidebar";
import type { AppUser } from "@/lib/auth/user";

export function AppShell({ children, user }: { children: React.ReactNode; user: AppUser }) {
  return <div className="flex min-h-screen bg-[#09090b]"><AppSidebar user={user} /><div className="flex min-w-0 flex-1 flex-col"><AppHeader /><main className="flex-1 overflow-x-hidden">{children}</main></div></div>;
}
