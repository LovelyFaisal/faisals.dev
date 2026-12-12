import Link from "next/link";
import type { Blog } from "@/.velite/index";
import { HiArrowUpLeft } from "react-icons/hi2";
interface BlogCardProps {
  blog: Blog;
  compact?: boolean;
}

// "قبل يومين"، "قبل ١٩ يومًا"، "قبل ٥ أسابيع"...
function timeAgo(date: string) {
  const rtf = new Intl.RelativeTimeFormat("ar-SA");
  const days = Math.round((new Date(date).getTime() - Date.now()) / 86400000);
  if (days === 0) return "اليوم";
  if (Math.abs(days) < 30) return rtf.format(days, "day");
  if (Math.abs(days) < 60) return rtf.format(Math.round(days / 7), "week");
  if (Math.abs(days) < 365) return rtf.format(Math.round(days / 30), "month");
  return rtf.format(Math.round(days / 365), "year");
}

export default function ArticleCard2({ blog, compact }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className={`flex items-center justify-between gap-4 ${compact ? "py-4" : "py-6"} first:pt-0 last:pb-0 group`}
    >
      <div className="flex flex-col gap-1">
        <h2 className={`${compact ? "text-base" : "text-lg"} font-bold`}>
          {blog.title}
        </h2>
        <span className="text-[#94A3B8] text-sm">{blog.category.name}</span>
      </div>
      <div className="flex items-center gap-3 shrink-0 text-[#94A3B8] text-xs">
        <HiArrowUpLeft
          size={14}
          className="opacity-0 group-hover:opacity-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
        />
        <time dateTime={blog.publishedAt}>{timeAgo(blog.publishedAt)}</time>
      </div>
    </Link>
  );
}
