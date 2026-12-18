import { endSession, isPasswordConfigured, passwordMatches, startSession } from "@/lib/session";

// Slows down guessing. Each server instance keeps its own count.
const WINDOW_MS = 60_000;
const MAX_FAILURES = 8;
let failures: number[] = [];

export async function POST(request: Request) {
  if (!isPasswordConfigured()) {
    return Response.json({ error: "The admin password has not been set up in Vercel yet." }, { status: 503 });
  }
  failures = failures.filter((time) => time > Date.now() - WINDOW_MS);
  if (failures.length >= MAX_FAILURES) {
    return Response.json({ error: "Too many attempts. Wait one minute, then try again." }, { status: 429 });
  }
  const body = (await request.json().catch(() => null)) as { password?: unknown } | null;
  if (typeof body?.password !== "string" || body.password.length > 512 || !passwordMatches(body.password)) {
    failures.push(Date.now());
    await new Promise((resolve) => setTimeout(resolve, 600));
    return Response.json({ error: "That password isn’t right." }, { status: 401 });
  }
  await startSession();
  return Response.json({ ok: true });
}

export async function DELETE() {
  await endSession();
  return Response.json({ ok: true });
}
