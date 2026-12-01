"use client";

import Image from "next/image";
import { useInView } from "@/hooks/useInView";
import Icon from "@/components/Icon";

interface HeroProps {
  onOpenCompanyProfile: () => void;
}

const CLIENTS = [
  "The Skill Indonesia",
  "CV. Imaji Sociopreneur",
  "Radar Jember (Jawa Pos)",
  "Pemerintah Kec. Pasirian",
];

export default function Hero({ onOpenCompanyProfile }: HeroProps) {
  const { ref: heroAnimRef, inView: heroAnimInView } = useInView(0.1);

  return (
    <section ref={heroAnimRef} className="relative pt-16 pb-20 md:pt-24 md:pb-24 bg-white bg-tech-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <div className={`space-y-7 ${heroAnimInView ? "animate-fade-in-left" : "reveal-hidden"}`}>
            <p className="inline-flex items-center px-3 py-1.5 rounded-full bg-orange-50 border border-orange-200/70 text-brand-orange-ink text-xs font-medium">
              Startup Konsultan IT &amp; Rekayasa Data · Jember, Jawa Timur
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 leading-[1.1]">
              Mitra Rekayasa Teknologi &amp; Transformasi Digital <span className="text-brand-orange-ink">Terdepan</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-[55ch] leading-relaxed">
              SCI Tech menghadirkan solusi rekayasa hulu-ke-hilir—mulai dari perangkat lunak enterprise, kecerdasan
              buatan (AI), telemetri IoT edge, hingga analitik data terintegrasi bagi klien B2B, agrikultur modern, dan
              instansi pemerintahan.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-orange-ink hover:bg-brand-orange-ink-hover text-white font-semibold text-sm transition-colors"
                href="https://wa.me/6289513259281?text=Halo%20SCI%20Tech,%20saya%20ingin%20konsultasikan%20proyek%20teknologi."
                rel="noopener noreferrer"
                target="_blank"
              >
                Konsultasikan Proyek Anda
                <Icon name="arrow-up-right" />
                <span className="sr-only">(membuka WhatsApp di tab baru)</span>
              </a>
              <button
                type="button"
                onClick={onOpenCompanyProfile}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 font-medium text-sm transition-colors bg-white hover:bg-slate-50 cursor-pointer"
              >
                <Icon name="file-text" />
                Lihat Company Profile
              </button>
              <a
                className="inline-flex items-center gap-1.5 px-3 py-3.5 text-slate-600 hover:text-slate-900 font-medium text-sm transition-colors"
                href="#portofolio"
              >
                Lihat Portofolio
                <Icon name="arrow-down" />
              </a>
            </div>

            {/* Trust metrics */}
            <dl className="pt-7 border-t border-slate-200 grid grid-cols-2 gap-6 max-w-md">
              <div className="flex flex-col gap-1">
                <dt className="text-sm text-slate-500">Arsitektur teruji, fail-safe &amp; edge computing</dt>
                <dd className="order-first text-2xl font-bold font-mono text-slate-900">
                  99.9% <span className="text-sm font-sans font-medium text-slate-500">uptime</span>
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-sm text-slate-500">End-to-end untuk agrikultur, industri &amp; publik</dt>
                <dd className="order-first text-2xl font-bold font-mono text-slate-900">B2B</dd>
              </div>
            </dl>
          </div>

          {/* Right: Hero Image */}
          <div className={`relative ${heroAnimInView ? "animate-fade-in-right delay-200" : "reveal-hidden"}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white">
              <div className="relative w-full aspect-[4/5] sm:aspect-[3/4]">
                <Image
                  src="/Tampilan HYDRA awal.png"
                  alt="Unit HYDRA Edge Controller buatan SCI Tech"
                  fill
                  className="object-cover object-center"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4 p-4 sm:p-5 rounded-xl bg-white/95 backdrop-blur-md border border-slate-200 text-slate-800">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-brand-blue-ink mb-1">Hardware Flagship</p>
                    <p className="font-display text-lg font-semibold text-slate-900 leading-snug">
                      HYDRA 01 Edge Industrial Controller
                    </p>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      Kontrol telemetri presisi untuk otomatisasi irigasi pertanian &amp; sensor industri jarak jauh.
                    </p>
                  </div>
                  <a
                    className="w-10 h-10 shrink-0 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-700 transition-colors"
                    href="#produk"
                    aria-label="Lihat detail produk HYDRA"
                  >
                    <Icon name="arrow-down" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Client strip */}
        <div className="mt-20 pt-10 border-t border-slate-200">
          <p className="text-center text-sm font-medium text-slate-500 mb-6">
            Dipercaya &amp; telah berkolaborasi bersama institusi terkemuka
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {CLIENTS.map((c) => (
              <li key={c} className="text-sm font-medium text-slate-600 tracking-wider uppercase">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
