import type { Metadata } from "next";
import { Suspense } from "react";
import { Info } from "lucide-react";
import BlogExplorer from "@/components/BlogExplorer";
import { PageHero } from "@/components/sections";

export const metadata: Metadata = {
  title: "Health Blog — Patient Education from a KwaMashu GP",
  description:
    "Practical, medically responsible health information from Philasande Medicare in KwaMashu, Durban: blood pressure, diabetes, child fever, flu prevention and more.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Health Blog" title="Health education for our community" intro="Clear, trustworthy health information to help you and your family make informed decisions." />
      <section className="section pt-4">
        <div className="container">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-medical-50" />}>
            <BlogExplorer />
          </Suspense>
          <div className="mt-14 flex gap-3 rounded-2xl bg-medical-50/70 p-5 text-sm text-ink-soft">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-medical" />
            <p>Articles on this blog provide general health information only and are not a substitute for professional medical advice, diagnosis or treatment. Always consult a doctor about your own health.</p>
          </div>
        </div>
      </section>
    </>
  );
}
