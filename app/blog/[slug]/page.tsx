import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, Calendar, Clock, Info } from "lucide-react";
import { BlogCard, BlogCover } from "@/components/blog";
import JsonLd from "@/components/JsonLd";
import { Reveal } from "@/components/motion";
import { CtaBand } from "@/components/sections";
import { formatDate, getPost, getRelated, posts } from "@/lib/blog";
import { getSiteUrl, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date, section: post.category },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = getRelated(post);
  const url = getSiteUrl();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          url: `${url}/blog/${post.slug}`,
          inLanguage: "en-ZA",
          publisher: { "@id": `${url}/#clinic` },
          audience: { "@type": "PeopleAudience", audienceType: "Patient" },
        }}
      />
      <article>
        <header className="bg-gradient-to-b from-medical-50 to-white">
          <div className="container max-w-4xl pb-10 pt-12">
            <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-medical-600 hover:text-navy"><ArrowLeft className="h-4 w-4" /> All articles</Link>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-muted">
              <Link href={`/blog?category=${post.category.toLowerCase().replace(/\s+/g, "-")}`} className="rounded-full bg-white px-3 py-1 font-semibold text-medical-600 ring-1 ring-medical-100 hover:bg-medical-50">{post.category}</Link>
              <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /><time dateTime={post.date}>{formatDate(post.date)}</time></span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{post.readingMinutes} min read</span>
            </div>
            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{post.excerpt}</p>
            <div className="mt-6 flex items-center gap-3">
              <Image src={site.doctor.photo} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover object-top" />
              <p className="text-sm"><span className="font-semibold text-navy-900">{site.name}</span><br /><span className="text-ink-muted">Patient education</span></p>
            </div>
          </div>
        </header>

        <div className="container max-w-4xl">
          <BlogCover post={post} large className="aspect-[21/9] rounded-4xl shadow-card" />
          <div className="prose prose-lg mx-auto mt-12 max-w-3xl prose-headings:font-display prose-headings:text-navy-900 prose-p:text-ink-soft prose-li:text-ink-soft prose-li:marker:text-medical">
            {post.sections.map((s, i) => (
              <section key={i}>
                {s.heading && <h2>{s.heading}</h2>}
                {s.paragraphs?.map((p, k) => <p key={k}>{p}</p>)}
                {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
                {s.callout && (
                  <div className="not-prose my-6 flex gap-3 rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-5 text-[15px] leading-relaxed text-amber-950">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" /> <p>{s.callout}</p>
                  </div>
                )}
              </section>
            ))}
          </div>
          <aside className="mx-auto mt-10 flex max-w-3xl gap-3 rounded-2xl bg-medical-50/80 p-5 text-sm text-ink-soft">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-medical" />
            <p>This article is general health information and not individual medical advice. If you have concerns about your health, please <Link href="/book" className="font-semibold text-navy underline">book a consultation</Link>. In an emergency, call 10177 or 112.</p>
          </aside>
        </div>
      </article>

      <section className="section">
        <div className="container">
          <h2 className="text-2xl font-bold sm:text-3xl">Related articles</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => <Reveal key={p.slug} delay={i * 0.06}><BlogCard post={p} /></Reveal>)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
