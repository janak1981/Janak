import { readPhoto } from "@/lib/storage";

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const photo = await readPhoto((await params).file);
  if (!photo) return new Response("Not found", { status: 404 });
  return new Response(photo.stream, {
    headers: {
      "Content-Type": photo.type,
      // Every upload gets a new address, so a photo never changes.
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
    },
  });
}
