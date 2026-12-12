"use client";

import { useEffect, useState } from "react";

interface TocItem {
  id: string;
  title: string;
  level: number;
}

export default function TableOfContents({ toc }: { toc: TocItem[] }) {
  const [activeId, setActiveId] = useState(toc[0]?.id);

  useEffect(() => {
    const headings = toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    // the active heading is the last one scrolled past the top of the page
    const onScroll = () => {
      let current = headings[0]?.id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top <= 120) current = heading.id;
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [toc]);

  return (
    <nav className="flex flex-col gap-3 text-sm">
      <span className="font-bold text-[#ededed]">محتويات المقال</span>
      <ul className="flex flex-col gap-2 border-s border-white/5">
        {toc.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`block -ms-px border-s py-0.5 transition-colors duration-200 ${
                item.level === 3 ? "ps-6" : "ps-3"
              } ${
                activeId === item.id
                  ? "border-primary text-white"
                  : "border-transparent text-[#94A3B8] hover:text-white"
              }`}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
