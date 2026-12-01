"use client";

import { useInView } from "@/hooks/useInView";
import { SMART_VALUES } from "@/data/landingData";
import SectionHeader from "@/components/SectionHeader";

export default function SmartValues() {
  const { ref: smartAnimRef, inView: smartAnimInView } = useInView(0.15);

  return (
    <section ref={smartAnimRef} className="py-24 bg-[#f8f9fb] border-y border-slate-100" id="tentang">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Fondasi Filosofi Rekayasa"
          title={
            <>
              Prinsip <span className="text-brand-blue-ink">SMART</span> dalam Setiap Solusi
            </>
          }
          description="Kami memegang teguh 5 nilai fundamental untuk menjamin setiap proyek memberikan dampak strategis berkesinambungan bagi mitra kami."
          className={`max-w-3xl mx-auto mb-14 ${smartAnimInView ? "animate-fade-in-up" : "reveal-hidden"}`}
        />

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {SMART_VALUES.map((val, i) => {
            const isBlue = val.color === "blue";
            return (
              <li
                key={val.letter}
                className={`p-6 rounded-xl bg-white border border-slate-200 flex flex-col ${
                  i === 4 ? "md:col-span-2 lg:col-span-1" : ""
                } ${smartAnimInView ? `animate-fade-in-up delay-${(i + 1) * 100}` : "reveal-hidden"}`}
              >
                <div
                  aria-hidden="true"
                  className={`w-11 h-11 rounded-lg ${
                    isBlue ? "bg-blue-50 text-brand-blue-ink" : "bg-orange-50 text-brand-orange-ink"
                  } flex items-center justify-center font-display font-bold text-lg`}
                >
                  {val.letter}
                </div>
                <p className="mt-4 text-xs font-medium text-slate-500">Pilar {val.pillar}</p>
                <h3 className="text-lg font-semibold text-slate-900 mt-1 leading-snug">{val.title}</h3>
                <p className="text-md text-slate-600 mt-2 flex-1">{val.desc}</p>
                <p className="mt-5 pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">{val.tag}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
