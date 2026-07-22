import { redirect } from "next/navigation";
import { getSession, type AuthSession } from "@/lib/auth/session";

export type AppUser = AuthSession;

export async function getAuthenticatedUser(): Promise<AppUser | null> {
  return getSession();
}

export async function requireAuthenticatedUser() {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  return user;
}
