import { isPortfolioContent } from "@/lib/content";
import { isSignedIn } from "@/lib/session";
import { isStorageConfigured, saveContent } from "@/lib/storage";

export async function PUT(request: Request) {
  if (!(await isSignedIn())) {
    return Response.json({ error: "You’ve been signed out. Sign in again in another tab, then save." }, { status: 401 });
  }
  if (!isStorageConfigured()) {
    return Response.json({ error: "Vercel storage isn’t connected yet, so nothing was saved." }, { status: 503 });
  }
  const content: unknown = await request.json().catch(() => null);
  if (!isPortfolioContent(content)) {
    return Response.json({ error: "That content isn’t valid, so nothing was saved." }, { status: 400 });
  }
  try {
    await saveContent(content);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Saving portfolio content failed:", error);
    return Response.json(
      { error: "Vercel storage didn’t accept the change, so nothing was saved. Check that the Blob store is private and connected." },
      { status: 502 },
    );
  }
}
