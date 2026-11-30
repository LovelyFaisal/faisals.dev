"use client";

import { useId, useState } from "react";
import { Check, ChevronDown, Plus } from "lucide-react";

type Category = { name: string; slug: string };

type Props = {
  value: Category;
  categories: Category[];
  onChange: (value: Category) => void;
  inputClass: string;
  labelClass: string;
};

// Latin names get a slug automatically; Arabic names need one typed in.
const slugify = (name: string) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s_-]/g, "")
    .replace(/\s+/g, "-");

export default function CategoryPicker({ value, categories, onChange, inputClass, labelClass }: Props) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const existing = categories.find((c) => c.name === value.name.trim());
  const isNew = !existing && value.name.trim() !== "";
  // Show every category while the field still holds a chosen one; filter once the user types.
  const query = existing ? "" : value.name.trim().toLowerCase();
  const matches = categories.filter(
    (c) => !query || c.name.toLowerCase().includes(query) || c.slug.toLowerCase().includes(query),
  );
  const options: (Category & { create?: boolean })[] = isNew
    ? [...matches, { name: value.name.trim(), slug: value.slug, create: true }]
    : matches;

  function choose(option: Category & { create?: boolean }) {
    onChange(option.create ? { name: option.name, slug: value.slug || slugify(option.name) } : option);
    setOpen(false);
  }

  function type(name: string) {
    const known = categories.find((c) => c.name === name.trim());
    // Keep following the name until the slug has been edited by hand.
    const auto = existing || value.slug === slugify(value.name);
    const slug = known ? known.slug : auto ? slugify(name) : value.slug;
    onChange({ name, slug });
    setActive(0);
    setOpen(true);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      setOpen(true);
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + step + options.length) % Math.max(1, options.length));
    } else if (e.key === "Enter" && open && options[active]) {
      e.preventDefault();
      choose(options[active]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <>
      <div className={labelClass}>
        <span>التصنيف</span>
        <div className="relative">
          <input
            role="combobox"
            aria-expanded={open}
            aria-controls={listId}
            className={`${inputClass} pe-9`}
            placeholder="اختر تصنيفاً أو اكتب تصنيفاً جديداً"
            value={value.name}
            onChange={(e) => type(e.target.value)}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            onKeyDown={onKeyDown}
          />
          <ChevronDown
            className={`pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-[#5b6472] transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
          {open && options.length > 0 && (
            <ul
              id={listId}
              role="listbox"
              className="absolute z-20 mt-1 max-h-64 w-full overflow-y-auto rounded-lg border border-white/10 bg-[#131316] p-1 shadow-xl shadow-black/40"
            >
              {options.map((option, i) => {
                const selected = !option.create && option.slug === value.slug && option.name === value.name;
                return (
                  <li
                    key={option.create ? "__new" : option.slug}
                    role="option"
                    aria-selected={selected}
                    // Fire before the input's blur closes the list.
                    onMouseDown={(e) => {
                      e.preventDefault();
                      choose(option);
                    }}
                    onMouseEnter={() => setActive(i)}
                    className={`flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-2 text-sm ${
                      i === active ? "bg-white/5" : ""
                    } ${option.create ? "text-primary border-t border-white/5 mt-1" : "text-[#ededed]"}`}
                  >
                    {option.create ? <Plus className="size-4" /> : <Check className={`size-4 ${selected ? "" : "invisible"}`} />}
                    <span className="flex-1 truncate">
                      {option.create ? `إضافة تصنيف جديد «${option.name}»` : option.name}
                    </span>
                    {!option.create && (
                      <span dir="ltr" className="text-[11px] text-[#5b6472]">
                        {option.slug}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <label className={labelClass}>
        <span className="flex items-center gap-2">
          رابط التصنيف (slug)
          {isNew && <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] text-primary">تصنيف جديد</span>}
        </span>
        <input
          className={`${inputClass} read-only:text-[#5b6472] read-only:cursor-not-allowed`}
          dir="ltr"
          readOnly={!isNew}
          placeholder={isNew ? "new-category" : ""}
          title={isNew ? undefined : "يُحدَّد تلقائياً من التصنيف المختار"}
          value={value.slug}
          onChange={(e) => onChange({ ...value, slug: e.target.value.trim() })}
        />
      </label>
    </>
  );
}
