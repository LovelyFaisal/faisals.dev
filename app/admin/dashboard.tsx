"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Post, PostMeta } from "@/lib/admin/posts";
import { createPost, deletePost, savePost, uploadImage } from "./actions";
import MarkdownEditor from "./markdown-editor";
import CategoryPicker from "./category-picker";

type Draft = PostMeta & { body: string; images: string[] };

const today = () => new Date().toISOString().slice(0, 10);

const emptyDraft = (): Draft => ({
  title: "",
  description: "",
  image: "",
  publishedAt: today(),
  isPublished: false,
  ltr: false,
  slug: "",
  category: { name: "", slug: "" },
  body: "",
  images: [],
});

const toDraft = ({ id: _id, ...post }: Post): Draft => post;

const inputClass =
  "w-full rounded-lg bg-[#131316] border border-white/5 px-3 py-2 text-sm text-[#ededed] placeholder:text-[#5b6472] focus:outline-none focus:border-primary/60 transition-colors";
const labelClass = "flex flex-col gap-1.5 text-xs text-[#94A3B8]";

export default function Dashboard({ posts }: { posts: Post[] }) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(posts[0]?.id ?? null);
  const [draft, setDraft] = useState<Draft>(() => (posts[0] ? toDraft(posts[0]) : emptyDraft()));
  const [saved, setSaved] = useState<Draft>(draft);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);
  const [pending, startTransition] = useTransition();

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);
  const isNew = selectedId === null;

  const categories = useMemo(
    () => [...new Map(posts.map((p) => [p.category.slug, p.category])).values()],
    [posts],
  );

  const filtered = posts.filter((p) =>
    `${p.title} ${p.slug} ${p.category.name}`.toLowerCase().includes(query.toLowerCase()),
  );

  function update<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
  }

  function confirmDiscard() {
    return !dirty || confirm("لديك تغييرات غير محفوظة. هل تريد تجاهلها؟");
  }

  function select(post: Post | null) {
    if (!confirmDiscard()) return;
    const next = post ? toDraft(post) : emptyDraft();
    setSelectedId(post?.id ?? null);
    setDraft(next);
    setSaved(next);
    setMessage(null);
  }

  function save() {
    startTransition(async () => {
      const { body, images: _images, ...meta } = draft;
      const result = selectedId
        ? await savePost(selectedId, meta, body)
        : await createPost(meta, body);

      if (!result.ok) {
        setMessage({ type: "error", text: result.error });
        return;
      }
      const next = toDraft(result.post);
      setSelectedId(result.post.id);
      setDraft(next);
      setSaved(next);
      setMessage({ type: "ok", text: "تم الحفظ" });
      router.refresh();
    });
  }

  function remove() {
    if (!selectedId || !confirm(`حذف "${draft.title}" نهائياً؟`)) return;
    startTransition(async () => {
      await deletePost(selectedId);
      const next = emptyDraft();
      setSelectedId(null);
      setDraft(next);
      setSaved(next);
      setMessage({ type: "ok", text: "تم حذف المقال" });
      router.refresh();
    });
  }

  async function uploadFile(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    try {
      const name = await uploadImage(selectedId, draft.slug, formData);
      setDraft((d) => ({ ...d, images: [...d.images, name].sort() }));
      setSaved((s) => ({ ...s, images: [...s.images, name].sort() }));
      return name;
    } catch (e) {
      setMessage({ type: "error", text: e instanceof Error ? e.message : "فشل رفع الصورة" });
      return null;
    }
  }

  // Ctrl/Cmd + S saves.
  const saveRef = useRef(save);
  saveRef.current = save;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        saveRef.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Warn before leaving the page with unsaved changes.
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-8 flex-1">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold text-[#ededed]">لوحة تحكم المقالات</h1>
          <p className="text-sm text-[#94A3B8]">
            {posts.length} مقالات · {posts.filter((p) => p.isPublished).length} منشورة · التعديلات تُحفظ في
            <code dir="ltr" className="mx-1 text-[#ababab]">content/blogs</code>
          </p>
        </div>
        <button
          onClick={() => select(null)}
          className="px-5 py-2 rounded-full bg-primary text-white text-sm font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors"
        >
          + مقال جديد
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        {/* Post list */}
        <aside className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-8rem)]">
          <input
            className={inputClass}
            placeholder="ابحث في المقالات..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <ul className="flex flex-col gap-1 overflow-y-auto">
            {isNew && (
              <li className="rounded-lg px-3 py-2.5 bg-primary/10 border border-primary/30 text-sm text-[#ededed]">
                {draft.title || "مقال جديد"}
              </li>
            )}
            {filtered.map((post) => {
              const active = post.id === selectedId;
              return (
                <li key={post.id}>
                  <button
                    onClick={() => !active && select(post)}
                    dir={post.ltr ? "ltr" : "rtl"}
                    className={`w-full text-start rounded-lg px-3 py-2.5 border transition-colors ${
                      active
                        ? "bg-primary/10 border-primary/30"
                        : "border-transparent hover:bg-[#131316] hover:border-white/5"
                    }`}
                  >
                    <p className="text-sm text-[#ededed] line-clamp-2">
                      {active && dirty && <span className="text-primary">● </span>}
                      {post.title}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-[#94A3B8]">
                      <span
                        className={`size-1.5 rounded-full ${post.isPublished ? "bg-emerald-400" : "bg-amber-400"}`}
                      />
                      <span>{post.isPublished ? "منشور" : "مسودة"}</span>
                      <span>·</span>
                      <span dir="ltr">{post.publishedAt}</span>
                      <span>·</span>
                      <span className="truncate">{post.category.name}</span>
                    </div>
                  </button>
                </li>
              );
            })}
            {!filtered.length && <li className="text-sm text-[#94A3B8] px-3 py-2">لا توجد نتائج</li>}
          </ul>
        </aside>

        {/* Editor */}
        <section className="flex flex-col gap-5 min-w-0">
          <div className="flex flex-wrap items-center gap-3 rounded-xl bg-[#131316] border border-white/5 px-4 py-3 lg:sticky lg:top-[72px] z-[5]">
            <span className="text-sm text-[#94A3B8] flex-1 truncate">
              {isNew ? "مقال جديد" : selectedId}
              {dirty && <span className="text-amber-400"> · غير محفوظ</span>}
            </span>
            {message && (
              <span className={`text-sm ${message.type === "ok" ? "text-emerald-400" : "text-red-400"}`}>
                {message.text}
              </span>
            )}
            {!isNew && saved.isPublished && (
              <Link
                href={`/blog/${saved.slug}`}
                target="_blank"
                className="text-sm text-[#94A3B8] hover:text-[#ededed] transition-colors"
              >
                عرض في الموقع ↗
              </Link>
            )}
            {!isNew && (
              <button
                onClick={remove}
                disabled={pending}
                className="px-4 py-1.5 rounded-full text-sm text-red-400 border border-red-400/20 hover:bg-red-400/10 disabled:opacity-50 transition-colors"
              >
                حذف
              </button>
            )}
            <button
              onClick={save}
              disabled={pending || (!dirty && !isNew)}
              title="Ctrl + S"
              className="px-5 py-1.5 rounded-full bg-primary text-white text-sm font-medium disabled:opacity-40 hover:bg-primary/90 transition-colors"
            >
              {pending ? "جارٍ الحفظ..." : isNew ? "إنشاء" : "حفظ"}
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className={`${labelClass} md:col-span-2`}>
              العنوان
              <input
                className={`${inputClass} text-base`}
                dir={draft.ltr ? "ltr" : "rtl"}
                value={draft.title}
                onChange={(e) => update("title", e.target.value)}
              />
            </label>

            <label className={`${labelClass} md:col-span-2`}>
              الوصف
              <textarea
                rows={2}
                className={`${inputClass} resize-y`}
                dir={draft.ltr ? "ltr" : "rtl"}
                value={draft.description}
                onChange={(e) => update("description", e.target.value)}
              />
            </label>

            <label className={labelClass}>
              الرابط (slug)
              <input
                className={inputClass}
                dir="ltr"
                placeholder="my-new-post"
                value={draft.slug}
                onChange={(e) => update("slug", e.target.value.trim())}
              />
            </label>

            <label className={labelClass}>
              تاريخ النشر
              <input
                type="date"
                className={`${inputClass} [color-scheme:dark]`}
                value={draft.publishedAt}
                onChange={(e) => update("publishedAt", e.target.value)}
              />
            </label>

            <CategoryPicker
              value={draft.category}
              categories={categories}
              onChange={(category) => update("category", category)}
              inputClass={inputClass}
              labelClass={labelClass}
            />

            <div className="flex flex-wrap gap-6 md:col-span-2 text-sm text-[#ededed]">
              <Toggle checked={draft.isPublished} onChange={(v) => update("isPublished", v)} label="منشور" />
              <Toggle checked={draft.ltr} onChange={(v) => update("ltr", v)} label="مقال باللغة الإنجليزية (LTR)" />
            </div>

          </div>

          <div className={labelClass}>
            المحتوى (Markdown)
            <MarkdownEditor
              value={draft.body}
              onChange={(body) => update("body", body)}
              title={draft.title}
              ltr={draft.ltr}
              folder={selectedId ? selectedId.split("/")[0] : /^[\w-]+$/.test(draft.slug) ? draft.slug : null}
              onUpload={uploadFile}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-5 w-9 rounded-full transition-colors ${checked ? "bg-primary" : "bg-white/10"}`}
      >
        <span
          className={`absolute top-0.5 size-4 rounded-full bg-white transition-all ${
            checked ? "start-[18px]" : "start-0.5"
          }`}
        />
      </button>
      {label}
    </label>
  );
}
