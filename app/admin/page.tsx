import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listPosts } from "@/lib/admin/posts";
import Dashboard from "./dashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "لوحة التحكم - المقالات",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  // The dashboard writes to content/ on disk, so it only exists while running `npm run dev`.
  if (process.env.NODE_ENV === "production") notFound();

  const posts = await listPosts();
  return <Dashboard posts={posts} />;
}
