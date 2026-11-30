"use server";

import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeStringify from "rehype-stringify";
import rehypeShiki from "@shikijs/rehype";
import { visit } from "unist-util-visit";
import type { Root } from "hast";
import { assertDev } from "@/lib/admin/posts";

// Velite copies relative images out of the post folder at build time; in the preview
// we point them at the dashboard's image route instead.
function rehypeLocalImages({ folder }: { folder: string }) {
  return (tree: Root) => {
    visit(tree, "element", (node) => {
      const src = node.properties?.src;
      if (node.tagName !== "img" || typeof src !== "string" || /^(https?:)?\/\/|^\/|^data:/.test(src)) return;
      const name = decodeURIComponent(src.replace(/^\.\//, ""));
      node.properties.src = `/admin/image?folder=${encodeURIComponent(folder)}&name=${encodeURIComponent(name)}`;
    });
  };
}

// Mirrors the markdown pipeline in velite.config.js so the preview matches the live site.
export async function renderMarkdown(markdown: string, folder: string) {
  assertDev();
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeLocalImages, { folder })
    .use(rehypeShiki, { theme: "github-dark-default" })
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}
