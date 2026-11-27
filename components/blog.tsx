import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import clsx from "clsx";
import { iconMap } from "./icons";
import { BrandArcs } from "./brand";
import { formatDate, type BlogPost } from "@/lib/blog";

const tones = {
  navy: "from-navy via-navy-800 to-navy-950",
  medical: "from-medical-400 via-medical to-navy",
  teal: "from-teal-400 via-teal-500 to-navy",
};

/** Branded featured image for articles (vector, lightweight, no stock photography). */
export function BlogCover({ post, className, large = false }: { post: BlogPost; className?: string; large?: boolean }) {
  const Icon = iconMap[post.cover.icon];
  return (
    <div role="img" aria-label={post.coverAlt} className={clsx("relative overflow-hidden bg-gradient-to-br", tones[post.cover.tone], className)}>
      <div className="bg-grid absolute inset-0 opacity-30 mix-blend-overlay" />
      <BrandArcs className="absolute -right-10 -top-10 h-[140%] w-auto opacity-25 [&_path]:stroke-white" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={clsx("inline-flex items-center justify-center rounded-3xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm", large ? "h-28 w-28" : "h-20 w-20")}>
          <Icon className={large ? "h-14 w-14" : "h-10 w-10"} strokeWidth={1.6} />
        </span>
      </div>
    </div>
  );
}

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
      <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true">
        <BlogCover post={post} className="aspect-[16/9] transition-transform duration-500 group-hover:scale-[1.03]" />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
          <span className="rounded-full bg-medical-50 px-2.5 py-1 font-semibold text-medical-600">{post.category}</span>
          <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /><time dateTime={post.date}>{formatDate(post.date)}</time></span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{post.readingMinutes} min read</span>
        </div>
        <h3 className="mt-4 text-xl font-bold leading-snug">
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-medical-600">{post.title}</Link>
        </h3>
        <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-medical-600">Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
      </div>
    </article>
  );
}
