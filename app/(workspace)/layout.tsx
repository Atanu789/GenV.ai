import { AppShell } from "@/components/app/app-shell";
import { requireAuthenticatedUser } from "@/lib/auth/user";

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAuthenticatedUser();
  return <AppShell user={user}>{children}</AppShell>;
}
