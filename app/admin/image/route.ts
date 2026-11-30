import fs from "node:fs/promises";
import path from "node:path";
import { BLOGS_DIR } from "@/lib/admin/posts";

const TYPES: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
};

// Serves images from content/blogs/<folder>/ so the dashboard can preview cover images.
export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return new Response("Not found", { status: 404 });
  }

  const { searchParams } = new URL(request.url);
  const folder = path.basename(searchParams.get("folder") ?? "");
  const name = path.basename(searchParams.get("name") ?? "");
  const type = TYPES[path.extname(name).toLowerCase()];
  if (!folder || !name || !type) return new Response("Not found", { status: 404 });

  try {
    const data = await fs.readFile(path.join(BLOGS_DIR, folder, name));
    return new Response(new Uint8Array(data), { headers: { "Content-Type": type, "Cache-Control": "no-store" } });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
