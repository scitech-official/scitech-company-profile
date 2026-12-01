"use client";

import { useInView } from "@/hooks/useInView";
import { COMPLIANCE_BADGES } from "@/data/landingData";
import Icon from "@/components/Icon";

export default function ComplianceSection() {
  const { ref: complianceAnimRef, inView: complianceAnimInView } = useInView(0.15);

  return (
    <section ref={complianceAnimRef} className="py-20 bg-white" aria-labelledby="kepatuhan-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center max-w-2xl mx-auto mb-12 space-y-3 ${
            complianceAnimInView ? "animate-fade-in-up" : "reveal-hidden"
          }`}
        >
          <p className="text-sm font-semibold text-brand-blue-ink">Jaminan Kualitas &amp; Legalitas</p>
          <h2 id="kepatuhan-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Standar Kepatuhan Rekayasa Berstandar Enterprise
          </h2>
          <p className="text-base text-slate-600 max-w-lg mx-auto">
            Setiap kesepakatan proyek dilindungi oleh payung hukum legal, jaminan kerahasiaan data, serta protokol
            rekayasa berstandar industri.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMPLIANCE_BADGES.map((c, i) => (
            <li
              key={c.title}
              className={`p-6 rounded-xl border border-slate-200 bg-slate-50/60 ${
                complianceAnimInView ? `animate-fade-in-up delay-${(i + 1) * 100}` : "reveal-hidden"
              }`}
            >
              <div className={`w-10 h-10 rounded-lg ${c.bg} ${c.color} flex items-center justify-center`}>
                <Icon name={c.icon} className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{c.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{c.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
