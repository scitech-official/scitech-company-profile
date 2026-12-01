"use client";

import { useInView } from "@/hooks/useInView";
import { TIMELINE_STEPS } from "@/data/landingData";

export default function WorkflowSection() {
  const { ref: timelineAnimRef, inView: timelineAnimInView } = useInView(0.15);

  return (
    <section ref={timelineAnimRef} className="py-24 bg-[#f8f9fb] border-y border-slate-100" id="alur-kerja">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center max-w-2xl mx-auto mb-14 space-y-4 ${
            timelineAnimInView ? "animate-fade-in-up" : "reveal-hidden"
          }`}
        >
          <p className="text-sm font-semibold text-brand-blue-ink">Metodologi Terstruktur</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            5 Tahap Rekayasa Presisi Hulu-ke-Hilir
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Dari diskusi perumusan awal hingga serah terima lisensi dan SLA maintenance, setiap fase memiliki output
            konkret yang terukur.
          </p>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {TIMELINE_STEPS.map((step, i) => (
            <li
              key={step.num}
              className={`p-6 rounded-xl bg-white border border-slate-200 flex flex-col ${
                timelineAnimInView ? `animate-fade-in-up delay-${(i + 1) * 100}` : "reveal-hidden"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  aria-hidden="true"
                  className={`w-9 h-9 rounded-lg ${step.bg} text-white flex items-center justify-center font-mono font-bold text-sm`}
                >
                  {step.num}
                </span>
                <span className="text-xs font-medium text-slate-500">{step.phase}</span>
              </div>

              <h3 className="mt-4 text-base font-bold text-slate-900 leading-tight">
                <span className="sr-only">Tahap {step.num}: </span>
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">{step.desc}</p>

              <p className="mt-5 pt-3 border-t border-slate-100 text-xs font-medium text-slate-700">{step.output}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
