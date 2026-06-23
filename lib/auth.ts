import "server-only";
import { cookies } from "next/headers";
import crypto from "node:crypto";

export type Role = "visitor" | "owner";

const SESSION_COOKIE = "tyy-session";
const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60;

function getSecret(): string {
  const s = process.env.SESSION_SECRET;
  if (!s) throw new Error("SESSION_SECRET is not set");
  return s;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", getSecret()).update(payload).digest("hex");
}

function verify(payload: string, sig: string): boolean {
  const expected = sign(payload);
  try {
    return crypto.timingSafeEqual(Buffer.from(expected, "hex"), Buffer.from(sig, "hex"));
  } catch {
    return false;
  }
}

export async function createSession(role: Role) {
  const exp = Date.now() + SESSION_TTL_SECONDS * 1000;
  const payload = `${role}.${exp}`;
  const sig = sign(payload);
  const store = await cookies();
  store.set(SESSION_COOKIE, `${payload}.${sig}`, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function readSession(): Promise<Role | null> {
  const store = await cookies();
  const raw = store.get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  const parts = raw.split(".");
  if (parts.length !== 3) return null;
  const [role, exp, sig] = parts;
  if (!verify(`${role}.${exp}`, sig)) return null;
  if (Number(exp) < Date.now()) return null;
  if (role !== "visitor" && role !== "owner") return null;
  return role as Role;
}

export async function clearSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export function checkOwner(username: string, password: string): boolean {
  const u = process.env.OWNER_USERNAME;
  const p = process.env.OWNER_PASSWORD;
  if (!u || !p) return false;
  return username === u && password === p;
}

export function checkVisitor(password: string): boolean {
  const p = process.env.VISITOR_PASSWORD;
  if (!p) return false;
  return password === p;
}
