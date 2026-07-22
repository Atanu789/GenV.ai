import { redirect } from "next/navigation";
import { getSession, type AuthSession } from "@/lib/auth/session";
import { currentUser } from "@/lib/data";

export type AppUser = AuthSession;

export async function getAuthenticatedUser(): Promise<AppUser | null> {
  const session = await getSession();
  if (!session) return null;

  return {
    ...session,
    // Demo repositories are still seeded under user_demo. When Prisma is connected, this becomes session.id.
    id: currentUser.id,
  };
}

export async function requireAuthenticatedUser() {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  return user;
}
