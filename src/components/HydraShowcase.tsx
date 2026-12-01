"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { useInView } from "@/hooks/useInView";
import { HYDRA_HOTSPOTS } from "@/data/landingData";
import Icon from "@/components/Icon";

interface HydraShowcaseProps {
  onOpenDatasheet: () => void;
}

const CAPABILITY_TABS = [
  {
    id: "spec",
    label: "Edge RTOS",
    content:
      "Didukung ESP32 Dual-Core 240MHz dengan FreeRTOS. Memproses kalkulasi sensor fertigasi lokal secara deterministik sehingga katup solenoid tetap bekerja tepat waktu meskipun koneksi internet terputus.",
  },
  {
    id: "protocol",
    label: "Protokol SCADA",
    content:
      "Mendukung komunikasi Modbus RTU/TCP, MQTT, RS485, sinyal analog 4-20mA, dan LoRaWAN. Siap dijembatani ke panel pompa eksisting, sensor soil moisture, dan server SCADA internal Anda.",
  },
  {
    id: "field",
    label: "Keandalan Lapangan",
    content:
      "Dirancang dengan proteksi lonjakan tegangan (surge protection), optical isolation pada jalur relay, dan casing bersertifikasi IP67 untuk mencegah korosi dari semprotan pupuk maupun air hujan lebat.",
  },
] as const;

const QUICK_SPECS = [
  ["Proteksi Fisik", "IP67 Weatherproof"],
  ["Antarmuka Lapangan", "Keypad 4×4 Matrix"],
  ["Layar On-Site", "LCD Telemetri 16×2"],
];

export default function HydraShowcase({ onOpenDatasheet }: HydraShowcaseProps) {
  const { ref: produkAnimRef, inView: produkAnimInView } = useInView(0.15);
  const [activeHotspotId, setActiveHotspotId] = useState<number>(1);
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabsId = useId();

  const selectedHotspot = HYDRA_HOTSPOTS.find((h) => h.id === activeHotspotId) || HYDRA_HOTSPOTS[0];

  // WAI-ARIA tabs: arrow keys move between tabs, Home/End jump to the ends.
  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = CAPABILITY_TABS.length - 1;
    const next =
      e.key === "ArrowRight" ? (index === last ? 0 : index + 1)
      : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActiveTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      ref={produkAnimRef}
      className="py-24 bg-slate-900 text-white relative overflow-hidden bg-tech-dots-dark"
      id="produk"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-14 space-y-4 ${
            produkAnimInView ? "animate-fade-in-up" : "reveal-hidden"
          }`}
        >
          <p className="text-sm font-semibold text-brand-orange">Hardware Flagship · Produk Asli SCI Tech Jember</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            HYDRA 01 Edge Industrial Controller
          </h2>
          <p className="text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Unit kendali komputasi cerdas di tingkat lokal (<em>edge intelligence</em>) yang dirancang khusus untuk
            kondisi ekstrem iklim tropis, otomatisasi fertigasi presisi, dan telemetri jarak jauh.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: product photo with hotspot pins */}
          <div className={`lg:col-span-7 space-y-5 ${produkAnimInView ? "animate-fade-in-left" : "reveal-hidden"}`}>
            <div className="relative rounded-2xl overflow-hidden bg-slate-950 border border-slate-700">
              <div className="relative w-full aspect-[4/3]">
                <Image
                  src="/Tampilan Produk Hydra Ori.jpeg"
                  alt="Unit fisik HYDRA 01 Edge Industrial Controller"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />

                {HYDRA_HOTSPOTS.map((spot) => {
                  const isActive = activeHotspotId === spot.id;
                  const isOrange = spot.color === "orange";
                  return (
                    <div
                      key={spot.id}
                      style={{ top: spot.top, left: spot.left }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    >
                      <button
                        type="button"
                        aria-label={`Pin ${spot.pinNumber}: ${spot.title}`}
                        aria-pressed={isActive}
                        onClick={() => setActiveHotspotId(spot.id)}
                        className="relative flex items-center justify-center w-10 h-10 rounded-full cursor-pointer"
                      >
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className={`absolute inset-1 rounded-full ${
                              isOrange ? "hotspot-pulse bg-brand-orange-ink" : "hotspot-pulse-blue bg-brand-blue-ink"
                            }`}
                          />
                        )}
                        <span
                          aria-hidden="true"
                          className={`relative flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold font-mono text-white shadow-md ${
                            isOrange ? "bg-brand-orange-ink" : "bg-brand-blue-ink"
                          } border-2 ${isActive ? "border-white scale-110" : "border-white/70"} transition-transform`}
                        >
                          {spot.pinNumber}
                        </span>
                      </button>

                      {/* Small label on mobile, where the inspector panel sits far below */}
                      {isActive && (
                        <div
                          aria-hidden="true"
                          className="absolute top-11 left-1/2 -translate-x-1/2 w-48 p-2.5 rounded-lg bg-slate-900/95 border border-slate-600 text-left z-30 animate-fade-in lg:hidden"
                        >
                          <span className="text-xs text-brand-orange block">{spot.subtitle}</span>
                          <span className="text-sm font-bold text-white leading-tight block mt-0.5">{spot.title}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/40 text-emerald-400 text-xs font-semibold">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-400" />
                Unit operasional · siap implementasi
              </p>

              <p className="absolute bottom-4 right-4 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-200">
                Pilih pin untuk melihat detail komponen
              </p>
            </div>

            {/* Quick spec pills */}
            <dl className="grid grid-cols-3 gap-3">
              {QUICK_SPECS.map(([label, val]) => (
                <div key={label} className="p-3 rounded-xl bg-slate-800/60 border border-slate-700 text-center">
                  <dt className="text-xs text-slate-400">{label}</dt>
                  <dd className="text-sm font-bold font-mono text-white mt-1">{val}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: component inspector */}
          <div
            className={`lg:col-span-5 space-y-6 ${
              produkAnimInView ? "animate-fade-in-right delay-200" : "reveal-hidden"
            }`}
          >
            <div className="rounded-2xl bg-slate-800/80 border border-slate-700 p-6 sm:p-7">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-700">
                <p className="text-sm font-semibold text-slate-300">Inspektor Komponen</p>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-900 text-sky-300 border border-slate-700">
                  PIN {selectedHotspot.pinNumber} / {String(HYDRA_HOTSPOTS.length).padStart(2, "0")}
                </span>
              </div>

              <div className="space-y-3" aria-live="polite">
                <p className="text-sm font-semibold text-brand-orange">{selectedHotspot.subtitle}</p>
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">{selectedHotspot.title}</h3>
                <p className="text-base text-slate-300 leading-relaxed">{selectedHotspot.desc}</p>

                <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-slate-700">
                  <p className="text-xs font-semibold text-slate-400">Spesifikasi standar industri</p>
                  <p className="mt-1 font-mono text-sm text-sky-300">{selectedHotspot.techSpec}</p>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-700">
                <p id={`${tabsId}-pins`} className="text-xs text-slate-400 mb-2">
                  Pilih komponen lainnya
                </p>
                <div role="group" aria-labelledby={`${tabsId}-pins`} className="grid grid-cols-4 gap-2">
                  {HYDRA_HOTSPOTS.map((spot) => {
                    const isCurrent = spot.id === activeHotspotId;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        aria-pressed={isCurrent}
                        onClick={() => setActiveHotspotId(spot.id)}
                        className={`py-2 px-1 rounded-lg text-sm font-mono font-bold transition-colors cursor-pointer border ${
                          isCurrent
                            ? "bg-brand-orange-ink text-white border-brand-orange-ink"
                            : "bg-slate-900/80 text-slate-300 border-slate-700 hover:text-white hover:border-slate-500"
                        }`}
                      >
                        Pin {spot.pinNumber}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Capability tabs (WAI-ARIA tabs pattern) */}
            <div className="rounded-2xl bg-slate-800/40 border border-slate-700 p-5 space-y-4">
              <div
                role="tablist"
                aria-label="Kapabilitas teknis HYDRA"
                className="flex flex-wrap items-center gap-2 border-b border-slate-700 pb-3"
              >
                {CAPABILITY_TABS.map((tab, i) => {
                  const selected = activeTab === i;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`${tabsId}-tab-${tab.id}`}
                      aria-selected={selected}
                      aria-controls={`${tabsId}-panel`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveTab(i)}
                      onKeyDown={(e) => onTabKeyDown(e, i)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors cursor-pointer ${
                        selected ? "bg-slate-700 text-white font-semibold" : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p
                role="tabpanel"
                id={`${tabsId}-panel`}
                aria-labelledby={`${tabsId}-tab-${CAPABILITY_TABS[activeTab].id}`}
                tabIndex={0}
                className="text-sm text-slate-300 leading-relaxed"
              >
                {CAPABILITY_TABS[activeTab].content}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenDatasheet}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-orange-ink hover:bg-brand-orange-ink-hover text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Icon name="file-text" />
                Lihat Spesifikasi Lengkap
              </button>
              <a
                href="#kontak"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-slate-600 hover:border-slate-400 text-slate-200 hover:text-white font-medium text-sm transition-colors"
              >
                Konsultasi Instalasi Lapangan
                <Icon name="arrow-down" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
