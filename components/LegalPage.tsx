import type { ReactNode } from "react";
import { PageHero } from "./sections";

export default function LegalPage({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={`Last updated: ${updated}`} />
      <section className="section pt-2">
        <div className="container">
          <div className="prose prose-lg mx-auto max-w-3xl prose-headings:font-display prose-headings:text-navy-900 prose-h2:mt-12 prose-p:text-ink-soft prose-li:text-ink-soft prose-a:text-medical-600">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
