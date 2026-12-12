"use client";

import { useRouter } from "next/navigation";
import { useId, useMemo, useRef, useState } from "react";
import { formatEur, localePath, type Locale } from "@/i18n/config";
import { normalizeForSearch } from "@/lib/catalog/display";
import { CodeMark } from "./CodeMark";
import { btnPrimary } from "./ui";

export interface SearchItem {
  slug: string;
  code: string;
  name: string;
  keywords: string;
  minPriceCents: number;
}

interface Props {
  items: SearchItem[];
  locale: Locale;
  label: string;
  placeholder: string;
  button: string;
  noResults: string;
  fromLabel: string;
}

export function DestinationSearch({ items, locale, label, placeholder, button, noResults, fromLabel }: Props) {
  const router = useRouter();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const q = normalizeForSearch(query);
    if (!q) return items.slice(0, 7);
    return items
      .filter((i) => i.keywords.includes(q))
      .sort((a, b) => Number(b.keywords.startsWith(q)) - Number(a.keywords.startsWith(q)))
      .slice(0, 7);
  }, [items, query]);

  const go = (slug: string) => {
    setOpen(false);
    router.push(localePath(locale, `/esim/${slug}`));
  };

  const submit = () => {
    const target = results[active] ?? results[0];
    if (target) go(target.slug);
    else setOpen(true);
  };

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="paper flex items-center gap-2 rounded-lg p-1.5 shadow-sm shadow-ink/5 transition focus-within:border-sea"
      >
        <label htmlFor={`${listId}-input`} className="sr-only">
          {label}
        </label>
        <svg className="ml-3 shrink-0 text-mute" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          id={`${listId}-input`}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && results[active] ? `${listId}-${results[active].slug}` : undefined}
          autoComplete="off"
          value={query}
          placeholder={placeholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
              setActive((a) => Math.min(a + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          className="min-w-0 flex-1 bg-transparent px-1 py-3 text-base text-ink outline-none placeholder:text-mute/70"
        />
        <button type="submit" className={`${btnPrimary} !px-5 !py-2.5`}>
          {button}
        </button>
      </form>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          className="paper absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-lg p-1.5 shadow-lg shadow-ink/10"
        >
          {results.length === 0 && <li className="px-3 py-3 text-sm text-mute">{noResults}</li>}
          {results.map((item, i) => (
            <li
              key={item.slug}
              id={`${listId}-${item.slug}`}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => {
                e.preventDefault();
                go(item.slug);
              }}
              className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 ${i === active ? "bg-canvas" : ""}`}
            >
              <CodeMark code={item.code} />
              <span className="flex-1 text-sm font-medium text-ink">{item.name}</span>
              <span className="font-mono text-xs text-mute">
                {fromLabel} {formatEur(item.minPriceCents, locale)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
