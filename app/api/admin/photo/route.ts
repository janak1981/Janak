import { isSignedIn } from "@/lib/session";
import { isStorageConfigured, photoExtension, savePhoto } from "@/lib/storage";

const MAX_BYTES = 4 * 1024 * 1024;

export async function POST(request: Request) {
  if (!(await isSignedIn())) return Response.json({ error: "You’ve been signed out. Sign in again." }, { status: 401 });
  if (!isStorageConfigured()) return Response.json({ error: "Vercel storage isn’t connected yet." }, { status: 503 });
  const bytes = Buffer.from(await request.arrayBuffer());
  const extension = photoExtension(bytes);
  if (!extension || bytes.length > MAX_BYTES) {
    return Response.json({ error: "Choose a JPG, PNG, or WebP photo under 4 MB." }, { status: 400 });
  }
  try {
    return Response.json({ url: await savePhoto(bytes, extension) });
  } catch (error) {
    console.error("Saving a photo failed:", error);
    return Response.json({ error: "Vercel storage didn’t accept the photo. Try again." }, { status: 502 });
  }
}
