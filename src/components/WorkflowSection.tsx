"use client";

import { useInView } from "@/hooks/useInView";
import { TIMELINE_STEPS } from "@/data/landingData";
import SectionHeader from "@/components/SectionHeader";

export default function WorkflowSection() {
  const { ref: timelineAnimRef, inView: timelineAnimInView } = useInView(0.15);

  return (
    <section ref={timelineAnimRef} className="py-24 bg-[#f8f9fb] border-y border-slate-100" id="alur-kerja">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          accent="blue"
          eyebrow="Metodologi Terstruktur"
          title="5 Tahap Rekayasa Presisi Hulu-ke-Hilir"
          description="Dari diskusi perumusan awal hingga serah terima lisensi dan SLA maintenance, setiap fase memiliki output konkret yang terukur."
          className={`max-w-3xl mx-auto mb-14 ${timelineAnimInView ? "animate-fade-in-up" : "reveal-hidden"}`}
        />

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

              <h3 className="mt-4 text-lg font-semibold text-slate-900 leading-snug">
                <span className="sr-only">Tahap {step.num}: </span>
                {step.title}
              </h3>
              <p className="text-md text-slate-600 mt-2 flex-1">{step.desc}</p>

              <p className="mt-5 pt-3 border-t border-slate-100 text-xs font-medium text-slate-700">{step.output}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
