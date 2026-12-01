"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { useInView } from "@/hooks/useInView";
import { PORTFOLIO_ITEMS, PortfolioItem } from "@/data/landingData";
import Icon from "@/components/Icon";

type Filter = "all" | PortfolioItem["filterGroup"];

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Semua Proyek" },
  { id: "iot", label: "Smart Farming & IoT" },
  { id: "ai", label: "Artificial Intelligence" },
  { id: "software", label: "Software Enterprise" },
  { id: "gov", label: "Sektor Publik & Edukasi" },
];

const countFor = (id: Filter) =>
  id === "all" ? PORTFOLIO_ITEMS.length : PORTFOLIO_ITEMS.filter((i) => i.filterGroup === id).length;

export default function PortfolioSection() {
  const { ref: portofolioAnimRef, inView: portofolioAnimInView } = useInView(0.1);
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const filterLabelId = useId();

  const filteredItems = PORTFOLIO_ITEMS.filter(
    (item) => activeFilter === "all" || item.filterGroup === activeFilter
  );

  return (
    <section ref={portofolioAnimRef} className="py-24 bg-white" id="portofolio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 ${
            portofolioAnimInView ? "animate-fade-in-up" : "reveal-hidden"
          }`}
        >
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-brand-orange">Rekam Jejak &amp; Studi Kasus</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Portofolio Rekayasa &amp; Implementasi Nyata
            </h2>
            <p className="text-base text-slate-600">
              Setiap karya kami diukur dari dampak strategis dan efisiensi nyata yang dirasakan oleh mitra, bukan sekadar
              baris kode yang terselesaikan.
            </p>
          </div>

          <a
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-brand-orange-ink hover:bg-brand-orange-ink-hover transition-colors self-start md:self-auto"
            href="https://wa.me/6289513259281?text=Halo%20SCI%20Tech,%20saya%20ingin%20melihat%20studi%20kasus%20lengkap."
            rel="noopener noreferrer"
            target="_blank"
          >
            Konsultasikan Kebutuhan Serupa
            <Icon name="arrow-up-right" />
            <span className="sr-only">(membuka WhatsApp di tab baru)</span>
          </a>
        </div>

        {/* Category filter (toggle buttons) */}
        <div className={`mb-10 ${portofolioAnimInView ? "animate-fade-in-up delay-100" : "reveal-hidden"}`}>
          <p id={filterLabelId} className="sr-only">
            Filter kategori portofolio
          </p>
          <div role="group" aria-labelledby={filterLabelId} className="flex flex-wrap items-center gap-2">
            {FILTERS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer border ${
                    isActive
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                  <span
                    className={`text-xs px-1.5 py-0.5 rounded-full font-mono ${
                      isActive ? "bg-white/20 text-white" : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {countFor(tab.id)}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            Menampilkan {filteredItems.length} proyek
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item, i) => (
            <li
              key={item.id}
              className={`rounded-xl border border-slate-200 overflow-hidden bg-white flex flex-col ${
                portofolioAnimInView ? `animate-fade-in-up delay-${Math.min(i + 1, 8) * 100}` : "reveal-hidden"
              }`}
            >
              {/* Browser window mockup frame */}
              <div className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex items-center justify-between select-none">
                <div aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono font-bold text-brand-orange">PROYEK #{item.num}</span>
              </div>

              <div className="relative w-full aspect-[16/10] bg-slate-950 p-3 sm:p-4">
                <div className="relative w-full h-full">
                  <Image
                    src={item.img}
                    alt={item.alt}
                    fill
                    className="object-contain object-center"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-700 text-xs font-medium text-slate-200">
                  {item.cat}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1 gap-5">
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-slate-500">{item.client}</p>
                  <h3 className="text-xl font-bold text-slate-900 leading-snug">{item.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{item.desc}</p>
                </div>

                {item.metric && (
                  <div className="mt-auto p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-4">
                    <p className="text-2xl sm:text-3xl font-bold font-mono text-slate-900 shrink-0">{item.metric}</p>
                    <div>
                      <p className="text-sm font-bold text-slate-800 leading-tight">{item.metricLabel}</p>
                      <p className="text-sm text-slate-500 mt-0.5">{item.metricNote}</p>
                    </div>
                  </div>
                )}

                <ul aria-label="Teknologi" className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <li key={t} className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono font-medium">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
