"use client";

import { useId, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { FAQ_LIST } from "@/data/landingData";
import Icon from "@/components/Icon";
import SectionHeader from "@/components/SectionHeader";

export default function FaqSection() {
  const { ref: faqAnimRef, inView: faqAnimInView } = useInView(0.15);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section ref={faqAnimRef} className="py-24 bg-[#f8f9fb] border-y border-slate-100" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Transparansi & Kejelasan"
          title="Pertanyaan yang Sering Diajukan"
          description="Segala hal yang perlu Anda ketahui mengenai skema kerja sama, legalitas NDA, serta jaminan purna-jual SCI Tech."
          className={`max-w-3xl mx-auto mb-14 ${faqAnimInView ? "animate-fade-in-up" : "reveal-hidden"}`}
        />

        {/* WAI-ARIA accordion: heading > button[aria-expanded] controlling a region */}
        <div className={`space-y-3 ${faqAnimInView ? "animate-fade-in-up delay-100" : "reveal-hidden"}`}>
          {FAQ_LIST.map((faq, i) => {
            const isOpen = openFaqIndex === i;
            const buttonId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <div key={faq.q} className="rounded-xl border border-slate-200 bg-white overflow-hidden">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                  >
                    <span className="text-base sm:text-lg font-semibold text-slate-900 leading-snug">{faq.q}</span>
                    <span
                      aria-hidden="true"
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? "bg-slate-900 text-white rotate-180" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <Icon name="chevron-down" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-6 sm:px-6 text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-4 animate-fade-in"
                >
                  {faq.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
