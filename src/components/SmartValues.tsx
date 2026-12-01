"use client";

import { useInView } from "@/hooks/useInView";
import { SMART_VALUES } from "@/data/landingData";

export default function SmartValues() {
  const { ref: smartAnimRef, inView: smartAnimInView } = useInView(0.15);

  return (
    <section ref={smartAnimRef} className="py-24 bg-[#f8f9fb] border-y border-slate-100" id="tentang">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center max-w-2xl mx-auto mb-14 space-y-4 ${
            smartAnimInView ? "animate-fade-in-up" : "reveal-hidden"
          }`}
        >
          <p className="text-sm font-semibold text-brand-orange-ink">Fondasi Filosofi Rekayasa</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Prinsip <span className="text-brand-blue-ink">SMART</span> dalam Setiap Solusi
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
            Kami memegang teguh 5 nilai fundamental untuk menjamin setiap proyek memberikan dampak strategis
            berkesinambungan bagi mitra kami.
          </p>
        </div>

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
                <p className="mt-4 text-xs font-semibold text-slate-500">Pilar {val.pillar}</p>
                <h3 className="text-base font-bold text-slate-900 mt-1 leading-tight">{val.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">{val.desc}</p>
                <p className="mt-5 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-500">{val.tag}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
