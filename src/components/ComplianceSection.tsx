"use client";

import { useInView } from "@/hooks/useInView";
import { COMPLIANCE_BADGES } from "@/data/landingData";
import Icon from "@/components/Icon";
import SectionHeader from "@/components/SectionHeader";

export default function ComplianceSection() {
  const { ref: complianceAnimRef, inView: complianceAnimInView } = useInView(0.15);

  return (
    <section ref={complianceAnimRef} className="py-20 bg-white" aria-labelledby="kepatuhan-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          accent="blue"
          size="sm"
          titleId="kepatuhan-heading"
          eyebrow="Jaminan Kualitas & Legalitas"
          title="Standar Kepatuhan Rekayasa Berstandar Enterprise"
          description="Setiap kesepakatan proyek dilindungi oleh payung hukum legal, jaminan kerahasiaan data, serta protokol rekayasa berstandar industri."
          className={`max-w-3xl mx-auto mb-12 ${complianceAnimInView ? "animate-fade-in-up" : "reveal-hidden"}`}
        />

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
              <h3 className="mt-4 text-lg font-semibold text-slate-900 leading-snug">{c.title}</h3>
              <p className="mt-2 text-md text-slate-600">{c.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
