import { get, put } from "@vercel/blob";
import { revalidateTag, unstable_cache } from "next/cache";
import {
  completeContent,
  isPortfolioContent,
  starterContent,
  type CompletePortfolioContent,
  type PortfolioContent,
} from "@/lib/content";

const CONTENT_PATH = "content/portfolio.json";
const CONTENT_TAG = "portfolio-content";

export function isStorageConfigured() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

async function readVercelContent(): Promise<PortfolioContent | null> {
  if (!isStorageConfigured()) return null;
  const result = await get(CONTENT_PATH, { access: "private", useCache: false });
  if (!result || result.statusCode !== 200) return null;
  const data: unknown = await new Response(result.stream).json();
  if (!isPortfolioContent(data)) throw new Error("The stored portfolio content has an invalid format.");
  return data;
}

/**
 * The site used to keep its content in Supabase. Until the first save to
 * Vercel storage, keep showing (and let the admin start from) that content.
 */
async function readEarlierContent(): Promise<PortfolioContent | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const headers: Record<string, string> = { apikey: key };
  // Only the older key format is a token that can be sent as one.
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
  const response = await fetch(`${url}/rest/v1/portfolio_content?id=eq.primary&select=data`, {
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Earlier content could not be read (${response.status}).`);
  const rows = (await response.json()) as { data: unknown }[];
  return isPortfolioContent(rows[0]?.data) ? rows[0].data : null;
}

/** Throws when storage cannot answer, so callers never mistake that for "empty". */
export async function readContent(): Promise<CompletePortfolioContent> {
  const saved = (await readVercelContent()) ?? (await readEarlierContent());
  return saved ? completeContent(saved) : starterContent;
}

const readCachedContent = unstable_cache(readContent, ["portfolio-content-v1"], {
  tags: [CONTENT_TAG],
  revalidate: 300,
});

export async function getPortfolioContent(): Promise<CompletePortfolioContent> {
  try {
    return await readCachedContent();
  } catch (error) {
    console.error("Portfolio content could not be read; showing starter content:", error);
    return starterContent;
  }
}

export async function saveContent(content: PortfolioContent) {
  await put(CONTENT_PATH, JSON.stringify(content), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
  });
  revalidateTag(CONTENT_TAG, { expire: 0 });
}

const photoTypes = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" } as const;

export function photoExtension(bytes: Buffer): keyof typeof photoTypes | null {
  if (bytes.subarray(0, 3).toString("hex") === "ffd8ff") return "jpg";
  if (bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") return "png";
  if (bytes.subarray(0, 4).toString() === "RIFF" && bytes.subarray(8, 12).toString() === "WEBP") return "webp";
  return null;
}

export async function savePhoto(bytes: Buffer, extension: keyof typeof photoTypes) {
  const file = `${crypto.randomUUID()}.${extension}`;
  await put(`photos/${file}`, bytes, { access: "private", contentType: photoTypes[extension] });
  return `/api/photo/${file}`;
}

export async function readPhoto(file: string) {
  const match = /^[0-9a-f-]{36}\.(jpg|png|webp)$/.exec(file);
  if (!match || !isStorageConfigured()) return null;
  const result = await get(`photos/${file}`, { access: "private" });
  if (!result || result.statusCode !== 200) return null;
  return { stream: result.stream, type: photoTypes[match[1] as keyof typeof photoTypes] };
}
