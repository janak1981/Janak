import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const MIN_PASSWORD_LENGTH = 12;
const COOKIE = "janak_admin";
const SESSION_SECONDS = 7 * 24 * 60 * 60;

// Values that have been printed in this public repository.
const publishedPasswords = new Set(["your-secure-password-123", "your-strong-password-here"]);

/** There is deliberately no fallback: without a real password nobody can sign in. */
function adminPassword() {
  const password = process.env.PORTFOLIO_ADMIN_PASSWORD ?? "";
  return password.length >= MIN_PASSWORD_LENGTH && !publishedPasswords.has(password) ? password : null;
}

export function isPasswordConfigured() {
  return adminPassword() !== null;
}

let cachedKey: { password: string; key: Buffer } | null = null;
function keyFor(password: string) {
  if (cachedKey?.password !== password) {
    cachedKey = { password, key: scryptSync(password, "janak-admin-session-v1", 32) };
  }
  return cachedKey.key;
}

// The key comes from the password, so changing it signs every device out.
const sign = (value: string, password: string) =>
  createHmac("sha256", keyFor(password)).update(value).digest();

export function passwordMatches(submitted: string) {
  const password = adminPassword();
  if (!password) return false;
  return timingSafeEqual(sign(`password:${submitted}`, password), sign(`password:${password}`, password));
}

const cookieOptions = {
  httpOnly: true,
  sameSite: "strict",
  secure: process.env.NODE_ENV === "production",
  path: "/",
} as const;

export async function startSession() {
  const password = adminPassword();
  if (!password) throw new Error("The admin password is not configured.");
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  const signature = sign(`session:${expires}`, password).toString("base64url");
  (await cookies()).set(COOKIE, `${expires}.${signature}`, { ...cookieOptions, maxAge: SESSION_SECONDS });
}

export async function endSession() {
  (await cookies()).set(COOKIE, "", { ...cookieOptions, maxAge: 0 });
}

export async function isSignedIn() {
  const password = adminPassword();
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!password || !signature || !/^\d+$/.test(expires) || Number(expires) < Date.now()) return false;
  const actual = Buffer.from(signature, "base64url");
  const expected = sign(`session:${expires}`, password);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
