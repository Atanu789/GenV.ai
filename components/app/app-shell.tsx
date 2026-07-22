import { AppHeader } from "@/components/app/app-header";
import { AppSidebar } from "@/components/app/app-sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return <div className="flex min-h-screen bg-[#09090b]"><AppSidebar /><div className="flex min-w-0 flex-1 flex-col"><AppHeader /><main className="flex-1 overflow-x-hidden">{children}</main></div></div>;
}
