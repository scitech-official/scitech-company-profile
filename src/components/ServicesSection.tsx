"use client";

import { useInView } from "@/hooks/useInView";
import { SERVICES_DATA } from "@/data/landingData";
import Icon from "@/components/Icon";

export default function ServicesSection() {
  const { ref: layananAnimRef, inView: layananAnimInView } = useInView(0.15);

  return (
    <section ref={layananAnimRef} className="py-24 bg-white" id="layanan">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 ${
            layananAnimInView ? "animate-fade-in-up" : "reveal-hidden"
          }`}
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-brand-orange-ink">Keahlian &amp; Kapabilitas Inti</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              4 Pilar Layanan Solusi Rekayasa Terpadu
            </h2>
            <p className="text-base text-slate-600">
              Dari coding aplikasi custom hingga deployment sensor hardware lapangan, kami menyatukan disiplin ilmu
              rekayasa secara menyeluruh.
            </p>
          </div>
          <a
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-brand-blue-ink hover:bg-brand-blue-ink-hover transition-colors self-start md:self-auto"
            href="#kontak"
          >
            Diskusikan Kebutuhan Anda
            <Icon name="arrow-down" />
          </a>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES_DATA.map((pilar, i) => {
            const isBlue = pilar.accent === "blue";
            return (
              <li
                key={pilar.label}
                className={`p-7 sm:p-8 rounded-xl bg-white border border-slate-200 flex flex-col ${
                  layananAnimInView ? `animate-fade-in-up delay-${(i + 1) * 100}` : "reveal-hidden"
                }`}
              >
                <span
                  className={`self-start px-2.5 py-1 rounded-md ${
                    isBlue ? "bg-blue-50 text-brand-blue-ink" : "bg-orange-50 text-brand-orange-ink"
                  } font-bold text-sm font-mono`}
                >
                  {pilar.label}
                </span>

                <h3 className="mt-5 text-xl font-bold text-slate-900 leading-tight">{pilar.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">{pilar.desc}</p>

                <ul className="mt-5 space-y-3 flex-1">
                  {pilar.items.map(([sub, text]) => (
                    <li key={sub} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${isBlue ? "bg-brand-blue" : "bg-brand-orange"}`}
                      />
                      <span>
                        <strong className="text-slate-800">{sub}</strong> {text}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 pt-4 border-t border-slate-100 text-sm text-slate-500">
                  <span className="font-semibold">Stack:</span>{" "}
                  <span className="font-mono text-[13px] text-slate-700">{pilar.tech}</span>
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
