import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const sessionCookieName = "genv_session";
const maxAgeSeconds = 60 * 60 * 24 * 30;

export type AuthSession = {
  id: string;
  email: string;
  name: string;
  workspace: string;
};

type MagicPayload = {
  email: string;
  exp: number;
  nonce: string;
};

export function getAuthSecret() {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("Missing NEXTAUTH_SECRET. Add a strong 32+ character secret to .env.local and .env.");
  }
  return secret;
}

export function createMagicToken(email: string) {
  const payload: MagicPayload = {
    email: email.trim().toLowerCase(),
    exp: Date.now() + 15 * 60 * 1000,
    nonce: randomUUID(),
  };
  return signPayload(payload);
}

export function verifyMagicToken(token: string): MagicPayload | null {
  const payload = verifyPayload<MagicPayload>(token);
  if (!payload || payload.exp < Date.now()) return null;
  return payload;
}

export function createSessionToken(email: string) {
  const normalizedEmail = email.trim().toLowerCase();
  const name = normalizedEmail.split("@")[0] || "Creator";
  return signPayload({
    id: `email_${hashValue(normalizedEmail).slice(0, 16)}`,
    email: normalizedEmail,
    name,
    workspace: "GenV.ai Studio",
    exp: Date.now() + maxAgeSeconds * 1000,
  });
}

export async function setSessionCookie(email: string) {
  const cookieStore = await cookies();
  cookieStore.set(sessionCookieName, createSessionToken(email), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(sessionCookieName);
}

export async function getSession(): Promise<AuthSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;
  if (!token) return null;

  const payload = verifyPayload<AuthSession & { exp: number }>(token);
  if (!payload || payload.exp < Date.now()) return null;

  return {
    id: payload.id,
    email: payload.email,
    name: payload.name,
    workspace: payload.workspace,
  };
}

function signPayload(payload: object) {
  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", getAuthSecret()).update(encodedPayload).digest("base64url");
  return `${encodedPayload}.${signature}`;
}

function verifyPayload<T>(token: string): T | null {
  const [encodedPayload, signature] = token.split(".");
  if (!encodedPayload || !signature) return null;

  const expected = createHmac("sha256", getAuthSecret()).update(encodedPayload).digest("base64url");
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) return null;

  try {
    return JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

function hashValue(value: string) {
  return createHmac("sha256", getAuthSecret()).update(value).digest("hex");
}
