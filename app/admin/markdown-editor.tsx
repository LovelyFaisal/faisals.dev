"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Bold,
  Code,
  Columns2,
  Eye,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link,
  List,
  ListChecks,
  ListOrdered,
  Maximize2,
  Minimize2,
  Minus,
  PenLine,
  Quote,
  SquareCode,
  Strikethrough,
  Table,
} from "lucide-react";
import { renderMarkdown } from "./preview";

type Mode = "write" | "split" | "preview";

type Props = {
  value: string;
  onChange: (value: string) => void;
  title: string;
  ltr: boolean;
  // Folder under content/blogs that relative images resolve against; null until the post has a slug.
  folder: string | null;
  // Uploads an image into the post folder and returns its file name, or null on failure.
  onUpload: (file: File) => Promise<string | null>;
};

const LIST_ITEM = /^(\s*)([-*+]|\d+\.)\s+(\[[ xX]\]\s+)?/;

const proseClass = `prose min-w-0 max-w-none dark:prose-invert
  prose-h1:text-3xl prose-h1:font-normal prose-h2:text-[32px] prose-h2:text-white prose-h2:mb-4
  prose-p:break-words prose-p:text-slate-300 prose-li:text-slate-300 prose-ul:pl-0`;

export default function MarkdownEditor({ value, onChange, title, ltr, folder, onUpload }: Props) {
  const textarea = useRef<HTMLTextAreaElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<Mode>("split");
  const [fullscreen, setFullscreen] = useState(false);
  const [html, setHtml] = useState("");
  const [rendering, setRendering] = useState(false);
  const [uploading, setUploading] = useState(false);
  const dir = ltr ? "ltr" : "rtl";

  // Re-render the preview shortly after typing stops.
  const renderId = useRef(0);
  useEffect(() => {
    if (mode === "write") return;
    const id = ++renderId.current;
    setRendering(true);
    const timer = setTimeout(async () => {
      try {
        const result = await renderMarkdown(value, folder ?? "");
        if (id === renderId.current) setHtml(result);
      } finally {
        if (id === renderId.current) setRendering(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [value, folder, mode]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFullscreen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [fullscreen]);

  // --- Text editing helpers -------------------------------------------------

  // Replaces [start, end) with text through execCommand so the browser's undo stack keeps working.
  function replaceRange(start: number, end: number, text: string, selStart?: number, selEnd?: number) {
    const ta = textarea.current;
    if (!ta) return;
    ta.focus();
    ta.setSelectionRange(start, end);
    if (!document.execCommand("insertText", false, text)) {
      ta.setRangeText(text, start, end, "end");
      onChange(ta.value);
    }
    if (selStart !== undefined) ta.setSelectionRange(start + selStart, start + (selEnd ?? selStart));
  }

  function wrap(before: string, after = before, placeholder = "نص") {
    const ta = textarea.current;
    if (!ta) return;
    const { selectionStart: s, selectionEnd: e } = ta;
    const selected = value.slice(s, e);

    // Toggle off when the selection is already wrapped.
    if (value.slice(s - before.length, s) === before && value.slice(e, e + after.length) === after) {
      replaceRange(s - before.length, e + after.length, selected, 0, selected.length);
      return;
    }
    const inner = selected || placeholder;
    replaceRange(s, e, before + inner + after, before.length, before.length + inner.length);
  }

  // Applies (or removes) a prefix on every line touched by the selection.
  function prefixLines(prefix: (i: number) => string, matcher: RegExp) {
    const ta = textarea.current;
    if (!ta) return;
    const start = value.lastIndexOf("\n", ta.selectionStart - 1) + 1;
    const endIdx = value.indexOf("\n", ta.selectionEnd);
    const end = endIdx === -1 ? value.length : endIdx;
    const lines = value.slice(start, end).split("\n");
    const allHave = lines.every((line) => matcher.test(line));
    const next = lines
      .map((line, i) => (allHave ? line.replace(matcher, "") : prefix(i) + line.replace(matcher, "")))
      .join("\n");
    replaceRange(start, end, next, next.length);
  }

  function insertBlock(block: string, cursor = block.length) {
    const ta = textarea.current;
    if (!ta) return;
    const { selectionStart: s, selectionEnd: e } = ta;
    const before = value.slice(0, s);
    const lead = !before || before.endsWith("\n\n") ? "" : before.endsWith("\n") ? "\n" : "\n\n";
    const trail = value.slice(e).startsWith("\n") ? "\n" : "\n\n";
    replaceRange(s, e, lead + block + trail, lead.length + cursor);
  }

  function insertLink() {
    const ta = textarea.current;
    if (!ta) return;
    const { selectionStart: s, selectionEnd: e } = ta;
    const selected = value.slice(s, e);
    if (/^https?:\/\//.test(selected)) {
      replaceRange(s, e, `[](${selected})`, 1);
    } else {
      const text = selected || "نص الرابط";
      replaceRange(s, e, `[${text}](https://)`, text.length + 3, text.length + 11);
    }
  }

  function insertCodeBlock() {
    const ta = textarea.current;
    if (!ta) return;
    const selected = value.slice(ta.selectionStart, ta.selectionEnd);
    insertBlock("```\n" + selected + "\n```", 3);
  }

  async function insertImages(files: File[], at?: [number, number]) {
    const images = files.filter((f) => f.type.startsWith("image/"));
    if (!images.length) return;
    const ta = textarea.current;
    const range = at ?? [ta?.selectionStart ?? value.length, ta?.selectionEnd ?? value.length];
    setUploading(true);
    try {
      const names: string[] = [];
      for (const file of images) {
        const name = await onUpload(file);
        if (name) names.push(name);
      }
      if (names.length) {
        const markdown = names.map((name) => `![](./${name})`).join("\n");
        replaceRange(range[0], range[1], markdown, 2);
      }
    } finally {
      setUploading(false);
    }
  }

  const heading = (level: number) =>
    prefixLines(() => "#".repeat(level) + " ", new RegExp(`^#{${level}}\\s+`));

  const tools: { icon: ReactNode; label: string; run: () => void; divider?: boolean; disabled?: boolean }[] = [
    { icon: <Heading2 />, label: "عنوان رئيسي", run: () => heading(2) },
    { icon: <Heading3 />, label: "عنوان فرعي", run: () => heading(3) },
    { icon: <Bold />, label: "عريض (Ctrl+B)", run: () => wrap("**"), divider: true },
    { icon: <Italic />, label: "مائل (Ctrl+I)", run: () => wrap("_") },
    { icon: <Strikethrough />, label: "يتوسطه خط", run: () => wrap("~~") },
    { icon: <Link />, label: "رابط (Ctrl+K)", run: insertLink, divider: true },
    { icon: <Code />, label: "كود (Ctrl+E)", run: () => wrap("`", "`", "code") },
    { icon: <SquareCode />, label: "كتلة كود", run: insertCodeBlock },
    { icon: <Quote />, label: "اقتباس", run: () => prefixLines(() => "> ", /^>\s?/) },
    { icon: <List />, label: "قائمة", run: () => prefixLines(() => "- ", /^\s*[-*+]\s+(?!\[)/), divider: true },
    { icon: <ListOrdered />, label: "قائمة مرقمة", run: () => prefixLines((i) => `${i + 1}. `, /^\s*\d+\.\s+/) },
    { icon: <ListChecks />, label: "قائمة مهام", run: () => prefixLines(() => "- [ ] ", /^\s*[-*+]\s+\[[ xX]\]\s+/) },
    {
      icon: <Table />,
      label: "جدول",
      run: () => insertBlock("| العمود ١ | العمود ٢ |\n| --- | --- |\n| | |", 2),
      divider: true,
    },
    { icon: <Minus />, label: "خط فاصل", run: () => insertBlock("---") },
    {
      icon: <ImagePlus />,
      label: folder ? "صورة (أو الصق / اسحب)" : "أدخل الرابط (slug) أولاً لرفع الصور",
      run: () => fileInput.current?.click(),
      disabled: !folder,
    },
  ];

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    const ta = e.currentTarget;
    if (e.ctrlKey || e.metaKey) {
      const shortcuts: Record<string, () => void> = {
        b: () => wrap("**"),
        i: () => wrap("_"),
        k: insertLink,
        e: () => wrap("`", "`", "code"),
      };
      const run = shortcuts[e.key.toLowerCase()];
      if (run) {
        e.preventDefault();
        run();
      }
      return;
    }

    const lineStart = value.lastIndexOf("\n", ta.selectionStart - 1) + 1;
    const line = value.slice(lineStart, ta.selectionStart);
    const match = line.match(LIST_ITEM);

    // Continue lists on Enter; an empty item ends the list.
    if (e.key === "Enter" && !e.shiftKey && match && ta.selectionStart === ta.selectionEnd) {
      e.preventDefault();
      if (line.length === match[0].length) {
        replaceRange(lineStart, ta.selectionStart, "", 0);
        return;
      }
      const [, indent, marker, task] = match;
      const nextMarker = /\d/.test(marker) ? `${parseInt(marker) + 1}.` : marker;
      const text = `\n${indent}${nextMarker} ${task ? "[ ] " : ""}`;
      replaceRange(ta.selectionStart, ta.selectionEnd, text, text.length);
      return;
    }

    // Tab / Shift+Tab nests list items.
    if (e.key === "Tab" && match) {
      e.preventDefault();
      if (e.shiftKey) {
        const remove = value.slice(lineStart, lineStart + 2) === "  " ? 2 : 0;
        if (remove) replaceRange(lineStart, lineStart + remove, "", ta.selectionStart - lineStart - remove);
      } else {
        replaceRange(lineStart, lineStart, "  ", ta.selectionStart - lineStart + 2);
      }
    }
  }

  function syncScroll() {
    const ta = textarea.current;
    const pv = previewRef.current;
    if (!ta || !pv || mode !== "split") return;
    const ratio = ta.scrollTop / Math.max(1, ta.scrollHeight - ta.clientHeight);
    pv.scrollTop = ratio * (pv.scrollHeight - pv.clientHeight);
  }

  const words = value.trim() ? value.trim().split(/\s+/).length : 0;
  const modes: { id: Mode; icon: ReactNode; label: string }[] = [
    { id: "write", icon: <PenLine />, label: "كتابة" },
    { id: "split", icon: <Columns2 />, label: "مقسوم" },
    { id: "preview", icon: <Eye />, label: "معاينة" },
  ];

  return (
    <div
      className={
        fullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-[#0A0A0C] p-3 md:p-5"
          : "flex flex-col rounded-xl border border-white/5 bg-[#131316] overflow-hidden"
      }
    >
      {/* Toolbar */}
      <div
        className={`flex flex-wrap items-center gap-1 px-2 py-1.5 border-b border-white/5 bg-[#131316] ${
          fullscreen ? "rounded-t-xl border border-white/5" : ""
        }`}
      >
        {mode !== "preview" &&
          tools.map((tool) => (
            <span key={tool.label} className="contents">
              {tool.divider && <span className="mx-1 h-5 w-px bg-white/10" />}
              <ToolButton label={tool.label} onClick={tool.run} disabled={tool.disabled}>
                {tool.icon}
              </ToolButton>
            </span>
          ))}

        <div className="ms-auto flex items-center gap-1">
          <div className="flex rounded-lg bg-[#0A0A0C] p-0.5 border border-white/5">
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs transition-colors [&_svg]:size-3.5 ${
                  mode === m.id ? "bg-primary text-white" : "text-[#94A3B8] hover:text-[#ededed]"
                }`}
              >
                {m.icon}
                <span className="hidden sm:inline">{m.label}</span>
              </button>
            ))}
          </div>
          <ToolButton label={fullscreen ? "خروج (Esc)" : "ملء الشاشة"} onClick={() => setFullscreen((f) => !f)}>
            {fullscreen ? <Minimize2 /> : <Maximize2 />}
          </ToolButton>
        </div>
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            insertImages([...(e.target.files ?? [])]);
            e.target.value = "";
          }}
        />
      </div>

      {/* Panes */}
      <div
        className={`grid min-h-0 ${fullscreen ? "flex-1 border-x border-white/5" : "h-[70vh]"} ${
          mode === "split" ? "md:grid-cols-2 grid-rows-2 md:grid-rows-1" : "grid-cols-1"
        }`}
      >
        <textarea
          ref={textarea}
          hidden={mode === "preview"}
          dir={dir}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          onScroll={syncScroll}
          onPaste={(e) => {
            const files = [...e.clipboardData.files];
            if (folder && files.some((f) => f.type.startsWith("image/"))) {
              e.preventDefault();
              insertImages(files);
            }
          }}
          onDragOver={(e) => folder && e.dataTransfer.types.includes("Files") && e.preventDefault()}
          onDrop={(e) => {
            const files = [...e.dataTransfer.files];
            if (folder && files.length) {
              e.preventDefault();
              insertImages(files);
            }
          }}
          placeholder="اكتب مقالك هنا... يمكنك لصق الصور أو سحبها مباشرة."
          spellCheck={false}
          className="h-full w-full resize-none bg-[#0E0E11] p-5 text-[15px] leading-8 text-[#ededed] placeholder:text-[#5b6472] focus:outline-none"
        />
        {mode !== "write" && (
          <div
            ref={previewRef}
            dir={dir}
            className={`relative h-full overflow-y-auto bg-[#0A0A0C] p-5 md:p-8 ${
              mode === "split" ? "border-t md:border-t-0 md:border-s border-white/5" : ""
            }`}
          >
            {title && <h1 className="text-3xl font-bold mb-6 text-[#ededed]">{title}</h1>}
            <div className={proseClass} dangerouslySetInnerHTML={{ __html: html }} />
            {!value.trim() && <p className="text-sm text-[#5b6472]">لا يوجد محتوى للمعاينة بعد.</p>}
          </div>
        )}
      </div>

      {/* Status bar */}
      <div
        className={`flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-1.5 border-t border-white/5 bg-[#131316] text-[11px] text-[#94A3B8] ${
          fullscreen ? "rounded-b-xl border border-white/5" : ""
        }`}
      >
        <span>{words.toLocaleString("ar")} كلمة</span>
        <span>~{Math.max(1, Math.round(words / 200)).toLocaleString("ar")} دقائق قراءة</span>
        {uploading && <span className="text-primary">جارٍ رفع الصورة...</span>}
        {rendering && mode !== "write" && <span>جارٍ تحديث المعاينة...</span>}
        <span className="ms-auto hidden md:inline" dir="ltr">
          Ctrl+B · Ctrl+I · Ctrl+K · Ctrl+E · Ctrl+S
        </span>
      </div>
    </div>
  );
}

function ToolButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      // Keep focus (and the selection) in the textarea.
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className="flex size-8 items-center justify-center rounded-md text-[#94A3B8] hover:bg-white/5 hover:text-[#ededed] disabled:opacity-30 disabled:hover:bg-transparent transition-colors [&_svg]:size-4"
    >
      {children}
    </button>
  );
}
