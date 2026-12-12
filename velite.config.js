import { defineConfig, s } from "velite";
import rehypeShiki from "@shikijs/rehype";
import readingTime from "reading-time";
import { visit } from "unist-util-visit";
import { toString } from "hast-util-to-string";

// Give h2/h3 headings an id so the table of contents can link to them,
// plus a "#" link that shows on hover
function rehypeHeadingIds() {
  return (tree) => {
    const used = new Map();
    visit(tree, "element", (node) => {
      if (node.tagName !== "h2" && node.tagName !== "h3") return;
      const base =
        toString(node)
          .trim()
          .toLowerCase()
          .replace(/[^\p{L}\p{N}\s-]/gu, "")
          .replace(/\s+/g, "-") || "section";
      const count = used.get(base) ?? 0;
      used.set(base, count + 1);
      node.properties.id = count ? `${base}-${count}` : base;
      node.children.push({
        type: "element",
        tagName: "a",
        properties: {
          href: `#${node.properties.id}`,
          className: ["heading-anchor"],
          ariaHidden: "true",
          tabIndex: -1,
        },
        children: [{ type: "text", value: "#" }],
      });
    });
  };
}

const decodeHtml = (str) =>
  str
    .replace(/<a [^>]*class="heading-anchor"[^>]*>#<\/a>/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&");





const page = s
  .object({
    body: s.markdown(),
    slug: s.slug('pages'),
  })
  .transform((data) => ({
    ...data,
    url: `/${data.slug}`,
  }));





// Define the blog schema
const blog = s
  .object({
    title: s.string(),
    description: s.string().optional(),
    publishedAt: s.isodate(),
    isPublished: s.boolean().default(true),
    ltr: s.boolean().default(false),
    body: s.markdown(),
    image: s.image(),
    category: s.object({
      name: s.string(),
      slug: s.string(),
    }),
    slug: s.string(),
  })
  .transform((data) => {
    return {
      ...data,
      url: `/blogs/${data.slug}`,
      readingTime: readingTime(data.body),
      toc: [...data.body.matchAll(/<h([23]) id="([^"]+)">(.*?)<\/h\1>/g)].map(
        ([, level, id, title]) => ({
          id,
          title: decodeHtml(title),
          level: Number(level),
        }),
      ),
    };
  });

export default defineConfig({
  root: "content",
  collections: {
    blogs: {
      name: "Blog",
      pattern: "blogs/**/*.md",
      schema: blog,
    },
    pages: {
      name: "Pages",
      pattern: "pages/**/*.md",
      schema: page,
    }
  },
  markdown: {
    rehypePlugins: [
      rehypeHeadingIds,
      [
        rehypeShiki, // eslint-disable-line @typescript-eslint/no-explicit-any
        { theme: "github-dark-default" },
      ],
    ],
  },
  output: {
    //data: ".velite/generated",
    //assets: "public/blogs",
    // clean: true,
  },
});
