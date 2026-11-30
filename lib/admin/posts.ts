import fs from "node:fs/promises";
import path from "node:path";

export const BLOGS_DIR = path.join(process.cwd(), "content", "blogs");

export type PostMeta = {
  title: string;
  description: string;
  image: string;
  publishedAt: string; // YYYY-MM-DD
  isPublished: boolean;
  ltr: boolean;
  slug: string;
  category: { name: string; slug: string };
};

export type Post = PostMeta & {
  // "folder/file.md", relative to content/blogs
  id: string;
  body: string;
  images: string[];
};

const IMAGE_EXT = /\.(png|jpe?g|gif|webp|avif|svg)$/i;
const SAFE_SEGMENT = /^[\w\-. ]+$/;

export function assertDev() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("The blog dashboard is only available in development.");
  }
}

// Resolves an id like "folder/file.md" and makes sure it stays inside content/blogs.
export function resolvePostPath(id: string) {
  const [folder, file, ...rest] = id.split("/");
  if (
    rest.length ||
    !folder ||
    !file ||
    !SAFE_SEGMENT.test(folder) ||
    !SAFE_SEGMENT.test(file) ||
    folder.startsWith(".") ||
    !file.endsWith(".md")
  ) {
    throw new Error(`Invalid post id: ${id}`);
  }
  return { dir: path.join(BLOGS_DIR, folder), file: path.join(BLOGS_DIR, folder, file) };
}

function parseScalar(raw: string): string | boolean {
  const value = raw.trim();
  if (value === "true") return true;
  if (value === "false") return false;
  if (value.startsWith('"') && value.endsWith('"')) {
    try {
      return JSON.parse(value);
    } catch {
      return value.slice(1, -1);
    }
  }
  if (value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replace(/''/g, "'");
  }
  return value;
}

// Minimal parser for the flat frontmatter used by the posts (one nested level for `category`).
function parseFrontmatter(source: string) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {} as Record<string, unknown>, body: source };

  const data: Record<string, unknown> = {};
  let parent: Record<string, unknown> | null = null;

  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const indented = /^\s+/.test(line);
    const sep = line.indexOf(":");
    if (sep === -1) continue;
    const key = line.slice(0, sep).trim();
    const rest = line.slice(sep + 1);

    if (indented && parent) {
      parent[key] = parseScalar(rest);
    } else if (!rest.trim()) {
      parent = {};
      data[key] = parent;
    } else {
      parent = null;
      data[key] = parseScalar(rest);
    }
  }

  return { data, body: match[2] };
}

function normalizeDate(value: string) {
  const [y, m, d] = value.split("-");
  if (!y || !m || !d) return value;
  return `${y}-${m.padStart(2, "0")}-${d.slice(0, 2).padStart(2, "0")}`;
}

export function serializePost(meta: PostMeta, body: string) {
  const q = (s: string) => JSON.stringify(s);
  const lines = [
    "---",
    `title: ${q(meta.title)}`,
    meta.description ? `description: ${q(meta.description)}` : null,
    `image: ${q(meta.image)}`,
    `publishedAt: ${meta.publishedAt}`,
    `isPublished: ${meta.isPublished}`,
    meta.ltr ? "ltr: true" : null,
    `slug: ${q(meta.slug)}`,
    "category:",
    `  name: ${q(meta.category.name)}`,
    `  slug: ${q(meta.category.slug)}`,
    "---",
  ].filter((line) => line !== null);
  return `${lines.join("\n")}\n${body.replace(/^\n+/, "")}`;
}

// Every post uses the same cover image; the dashboard doesn't let it be changed.
export const DEFAULT_IMAGE = "Digital Global Network Map.png";

// velite resolves `image` relative to the post, so each post folder needs its own copy.
export async function ensureDefaultImage(dir: string) {
  const target = path.join(dir, DEFAULT_IMAGE);
  if (await fs.stat(target).catch(() => null)) return;

  const folders = await fs.readdir(BLOGS_DIR);
  const sources = [
    ...folders.map((folder) => path.join(BLOGS_DIR, folder, DEFAULT_IMAGE)),
    path.join(process.cwd(), "public", "Digital Global Network Map-0a1f992f.png"),
  ];
  for (const source of sources) {
    if (source !== target && (await fs.stat(source).catch(() => null))) {
      await fs.copyFile(source, target);
      return;
    }
  }
  throw new Error(`Couldn't find a copy of "${DEFAULT_IMAGE}" to use as the cover image`);
}

export async function listImages(dir: string) {
  const entries = await fs.readdir(dir).catch(() => [] as string[]);
  return entries.filter((name) => IMAGE_EXT.test(name)).sort();
}

export async function readPost(id: string): Promise<Post> {
  const { dir, file } = resolvePostPath(id);
  const source = await fs.readFile(file, "utf8");
  const { data, body } = parseFrontmatter(source);
  const category = (data.category ?? {}) as Record<string, unknown>;

  return {
    id,
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    image: String(data.image ?? ""),
    publishedAt: normalizeDate(String(data.publishedAt ?? "")),
    isPublished: data.isPublished !== false,
    ltr: data.ltr === true,
    slug: String(data.slug ?? ""),
    category: {
      name: String(category.name ?? ""),
      slug: String(category.slug ?? ""),
    },
    body,
    images: await listImages(dir),
  };
}

export async function listPosts(): Promise<Post[]> {
  const folders = await fs.readdir(BLOGS_DIR, { withFileTypes: true });
  const ids: string[] = [];

  for (const folder of folders) {
    if (!folder.isDirectory()) continue;
    const files = await fs.readdir(path.join(BLOGS_DIR, folder.name));
    for (const file of files) {
      if (file.endsWith(".md")) ids.push(`${folder.name}/${file}`);
    }
  }

  const posts = await Promise.all(ids.map(readPost));
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
