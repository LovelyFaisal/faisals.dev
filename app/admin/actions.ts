"use server";

import fs from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import {
  BLOGS_DIR,
  DEFAULT_IMAGE,
  assertDev,
  ensureDefaultImage,
  listPosts,
  readPost,
  resolvePostPath,
  serializePost,
  type Post,
  type PostMeta,
} from "@/lib/admin/posts";

type Result = { ok: true; post: Post } | { ok: false; error: string };

const SLUG = /^[\w-]+$/;

async function validate(meta: PostMeta, id?: string) {
  if (!meta.title.trim()) return "العنوان مطلوب";
  if (!SLUG.test(meta.slug)) return "الرابط (slug) يجب أن يحتوي على حروف إنجليزية وأرقام و - و _ فقط";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.publishedAt)) return "تاريخ النشر غير صالح";
  if (!meta.category.name.trim() || !SLUG.test(meta.category.slug)) return "التصنيف واسمه اللاتيني (slug) مطلوبان";

  const posts = await listPosts();
  if (posts.some((p) => p.slug === meta.slug && p.id !== id)) {
    return `يوجد مقال آخر بنفس الرابط: ${meta.slug}`;
  }
  return null;
}

export async function savePost(id: string, meta: PostMeta, body: string): Promise<Result> {
  assertDev();
  const error = await validate(meta, id);
  if (error) return { ok: false, error };

  const { dir, file } = resolvePostPath(id);
  await ensureDefaultImage(dir);
  await fs.writeFile(file, serializePost({ ...meta, image: DEFAULT_IMAGE }, body), "utf8");
  revalidatePath("/admin");
  return { ok: true, post: await readPost(id) };
}

export async function createPost(meta: PostMeta, body: string): Promise<Result> {
  assertDev();
  const error = await validate(meta);
  if (error) return { ok: false, error };

  // The folder may already exist if images were uploaded before the first save.
  const dir = path.join(BLOGS_DIR, meta.slug);
  await fs.mkdir(dir, { recursive: true });
  if ((await fs.readdir(dir)).some((name) => name.endsWith(".md"))) {
    return { ok: false, error: `المجلد content/blogs/${meta.slug} يحتوي على مقال مسبقاً` };
  }

  const id = `${meta.slug}/${meta.slug}.md`;
  await ensureDefaultImage(dir);
  await fs.writeFile(resolvePostPath(id).file, serializePost({ ...meta, image: DEFAULT_IMAGE }, body), "utf8");
  revalidatePath("/admin");
  return { ok: true, post: await readPost(id) };
}

export async function deletePost(id: string) {
  assertDev();
  const { dir, file } = resolvePostPath(id);
  await fs.rm(file);
  // Remove the folder too unless another post still lives in it.
  const remaining = await fs.readdir(dir);
  if (!remaining.some((name) => name.endsWith(".md"))) {
    await fs.rm(dir, { recursive: true });
  }
  revalidatePath("/admin");
}

// Uploads an image into the post's folder. Returns the stored file name.
export async function uploadImage(id: string | null, slug: string, formData: FormData) {
  assertDev();
  const file = formData.get("file");
  if (!(file instanceof File) || !file.size) throw new Error("No file");

  const dir = id
    ? resolvePostPath(id).dir
    : SLUG.test(slug)
      ? path.join(BLOGS_DIR, slug)
      : null;
  if (!dir) throw new Error("Set a valid slug before uploading an image");

  // No spaces so the name can be used as-is in a markdown link; never overwrite an existing file
  // (pasted screenshots all arrive as "image.png").
  const { name: base, ext } = path.parse(path.basename(file.name).replace(/[^\w\-.]+/g, "-"));
  await fs.mkdir(dir, { recursive: true });
  const existing = new Set(await fs.readdir(dir));
  let name = `${base || "image"}${ext}`;
  for (let i = 1; existing.has(name); i++) name = `${base || "image"}-${i}${ext}`;

  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return name;
}
