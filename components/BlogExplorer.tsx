"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import clsx from "clsx";
import { BlogCard } from "./blog";
import { categories, sortedPosts, type BlogCategory } from "@/lib/blog";

const slugify = (c: string) => c.toLowerCase().replace(/\s+/g, "-");

export default function BlogExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initialCat = categories.find((c) => slugify(c) === params.get("category")) ?? "All";
  const [category, setCategory] = useState<BlogCategory | "All">(initialCat);
  const [q, setQ] = useState(params.get("q") ?? "");

  const pick = (c: BlogCategory | "All") => {
    setCategory(c);
    const sp = new URLSearchParams(params.toString());
    if (c === "All") sp.delete("category"); else sp.set("category", slugify(c));
    router.replace(`${pathname}${sp.toString() ? `?${sp}` : ""}`, { scroll: false });
  };

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return sortedPosts.filter((p) =>
      (category === "All" || p.category === category) &&
      (!term || [p.title, p.excerpt, p.category, ...p.sections.flatMap((s) => [s.heading ?? "", ...(s.paragraphs ?? []), ...(s.list ?? [])])].join(" ").toLowerCase().includes(term)),
    );
  }, [q, category]);

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {(["All", ...categories] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => pick(c)}
              aria-pressed={category === c}
              className={clsx("relative rounded-full px-4 py-2 text-sm font-semibold transition", category === c ? "text-white" : "bg-medical-50 text-navy hover:bg-medical-100")}
            >
              {category === c && <motion.span layoutId="cat-pill" className="absolute inset-0 -z-0 rounded-full bg-navy" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input id="blog-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles…" className="input rounded-full pl-11 pr-10" />
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-muted hover:bg-medical-50"><X className="h-4 w-4" /></button>
          )}
        </div>
      </div>

      <p className="mt-6 text-sm text-ink-muted" aria-live="polite">{results.length} article{results.length === 1 ? "" : "s"}{category !== "All" ? ` in ${category}` : ""}{q ? ` matching “${q}”` : ""}</p>

      <motion.div layout className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25 }}>
              <BlogCard post={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <div className="mt-6 rounded-3xl border border-dashed border-navy-100 p-12 text-center">
          <p className="font-semibold text-navy-900">No articles found.</p>
          <button type="button" onClick={() => { setQ(""); pick("All"); }} className="mt-3 font-semibold text-medical-600 underline">Clear filters</button>
        </div>
      )}
    </div>
  );
}
