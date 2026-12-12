import blogs from "@/.velite/blogs.json";
import { notFound } from "next/navigation";
import AnimatedItem from "@/components/animated-item";
import Category from "@/components/more-layout";
import Link from "next/link";
import Heading from "@/components/heading";
import { FaXTwitter } from "react-icons/fa6";
import CopyButton from "@/components/copy-button";
import TableOfContents from "@/components/table-of-contents";
import ReadingProgress from "@/components/reading-progress";
import { FaLinkedinIn } from "react-icons/fa";
import { MdAccessTime } from "react-icons/md";
import { CiCalendar } from "react-icons/ci";
import type { Metadata } from "next";
import type { Blog } from "@/.velite";
export const dynamicParams = false;
interface BlogProps {
  params: Promise<{ slug: string }>;
}

function getBlogBySlug(slug: string) {
  return blogs.find((blog) => blog.slug === slug && blog.isPublished);
}

export async function generateMetadata({
  params,
}: BlogProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) {
    return {};
  }

  return {
    title: `${blog.title} - فيصل الحربي`,
    description: blog.description || "مقالة في مدونة فيصل الحربي",
  };
}

const ArticleHeader = ({ blog }: { blog: Blog }) => {
  const publishedAt = new Date(blog.publishedAt).toLocaleDateString("ar-SA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="py-10 flex flex-col">
      <div className="flex flex-col pb-6 border-b border-white/5">
        <AnimatedItem delay={0}>
          <Link
            href="/blog"
            className="flex items-center mb-6 gap-1 hover:opacity-75 transition-opacity group text-primary text-sm"
          >
            <svg
              width="18"
              height="18"
              className="rotate-180 group-hover:-translate-x-0.5 transition-transform"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.75 9L14.25 9M14.25 9L9 3.75M14.25 9L9 14.25"
                className="text-blue-500"
                stroke="#2B7EFD"
                strokeWidth="1.5"
                strokeMiterlimit="10"
              />
            </svg>
            العودة إلى المقالات
          </Link>
        </AnimatedItem>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-[12.5px] text-[#94A3B8]">
          <AnimatedItem delay={0.1}>
            <span className="w-fit bg-[#131316] border border-white/10 px-2 py-1 rounded text-primary font-medium">
              {blog.category.name}
            </span>
          </AnimatedItem>
          <AnimatedItem delay={0.2}>
            <div className="flex gap-1 items-center">
              <CiCalendar size={15} />
              <span>{publishedAt}</span>
            </div>
          </AnimatedItem>

          <AnimatedItem delay={0.3}>
            <div className="flex gap-1 items-center">
              <MdAccessTime />
              <span>
                {blog.readingTime.text
                  .replace("min read", "دقائق قراءة")
                  .replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[parseInt(d)])}
              </span>
            </div>
          </AnimatedItem>
        </div>

        <AnimatedItem delay={0}>
          <h1 className="text-[26px] md:text-[32px] font-bold leading-[1.4] mb-3">
            {blog.title}
          </h1>
        </AnimatedItem>
        <p className="text-[15px] text-[#94A3B8] leading-relaxed">
          {blog.description}
        </p>
      </div>
    </div>
  );
};
export default async function Page({ params }: BlogProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) {
    notFound();
  }
  const encodedText = encodeURIComponent(`عجبني هذا المقال: ${blog.title}`);
  const encodedUrl = encodeURIComponent(
    `https://faisals.dev/blog/${blog.slug}`,
  );
  const shareLink = `https://x.com/intent/post?url=${encodedUrl}&text=${encodedText}`;

  return (
    <>
      <ReadingProgress ltr={blog.ltr} />
      <div className="container" dir={blog.ltr ? "ltr" : ""}>
        <div className="max-w-[700px]">
        <ArticleHeader blog={blog} />

        <AnimatedItem delay={0.4}>
          <div className="relative flex gap-12">
            {blog.toc.length > 1 && (
              <aside
                className={`hidden xl:block absolute inset-y-0 w-52 ${
                  blog.ltr ? "left-full ml-12" : "right-full mr-12"
                }`}
              >
                <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
                  <TableOfContents toc={blog.toc} />
                </div>
              </aside>
            )}
            <div
              className="prose dark:prose-invert article min-w-0 max-w-none pb-5 prose-p:break-words prose-headings:scroll-mt-24"
            >
              <div dangerouslySetInnerHTML={{ __html: blog.body }}></div>
            </div>
          </div>
        </AnimatedItem>

        <div className="flex items-center gap-2 pt-4 border-t border-white/5">
          <span className="font-bold">شارك المقال:</span>
          <a
            href={shareLink}
            target="_blank"
            className="bg-[#131316] p-2 border border-white/5 rounded-full transition-colors hover:border-white/10"
          >
            <FaXTwitter size={16} />
          </a>
        </div>
        </div>

        <div className="flex flex-col gap-6 pb-16 pt-20">
          <Link href="/blog">
            <Heading title="المزيد من المقالات" />
          </Link>
          <Category category={blog.category.slug} currentSlug={blog.slug} />
        </div>
      </div>
    </>
  );
}

export function generateStaticParams() {
  return blogs
    .filter((blog) => blog.isPublished)
    .map((blog) => ({ slug: blog.slug }));
}
