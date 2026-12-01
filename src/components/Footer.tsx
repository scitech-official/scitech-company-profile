"use client";

import Image from "next/image";
import { WhatsAppIcon } from "@/components/Icon";

const SERVICE_LINKS = [
  "Pengembangan Software",
  "Artificial Intelligence",
  "Internet of Things",
  "Analisis Data",
  "HYDRA Edge Controller",
];

const PORTFOLIO_LINKS = [
  "Ramadhan Camp Platform",
  "HYDRA Greenhouse",
  "Smart School Attendance (SSAS)",
  "Sistem Manajemen Bimbel",
  "SPK Pasirian",
  "AI Radar Jember",
  "Filter Spam Judi Online",
];

const HEADING_CLASS = "text-sm font-semibold text-white";
const LINK_CLASS = "hover:text-white transition-colors";

export default function Footer() {
  return (
    <>
      <footer className="bg-[#060b14] text-slate-400 pt-16 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-10 border-b border-slate-800">
            {/* Brand & Address */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <span className="relative h-8 w-8 shrink-0">
                  <Image src="/Group 6.png" alt="" fill className="object-contain" />
                </span>
                <span className="relative h-5 w-28 shrink-0">
                  <Image src="/Group 14.png" alt="SCI Tech" fill className="object-contain" />
                </span>
              </div>
              <p className="text-sm leading-relaxed max-w-sm">
                PT Solusi Cerdas Infrastructure Technology (SCI Tech) — Startup konsultan IT dan rekayasa data dari
                Jember, Jawa Timur. Solusi hulu-ke-hilir untuk B2B, agrikultur modern, dan instansi pemerintahan.
              </p>
              <address className="not-italic text-sm space-y-1">
                <span className="block font-semibold text-slate-200">Alamat Kantor &amp; Lab</span>
                <span className="block">Jl. Raden Patah VI No. 90, Jember, Jawa Timur</span>
              </address>
            </div>

            <nav aria-labelledby="footer-layanan" className="space-y-3">
              <h2 id="footer-layanan" className={HEADING_CLASS}>
                Pilar Layanan
              </h2>
              <ul className="space-y-2 text-sm">
                {SERVICE_LINKS.map((s) => (
                  <li key={s}>
                    <a className={LINK_CLASS} href={s.includes("HYDRA") ? "#produk" : "#layanan"}>
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-portofolio" className="space-y-3">
              <h2 id="footer-portofolio" className={HEADING_CLASS}>
                Portofolio
              </h2>
              <ul className="space-y-2 text-sm">
                {PORTFOLIO_LINKS.map((s) => (
                  <li key={s}>
                    <a className={LINK_CLASS} href="#portofolio">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-3">
              <h2 className={HEADING_CLASS}>Kontak &amp; Legalitas</h2>
              <div className="text-sm space-y-1.5 bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                <a
                  className="block text-white font-semibold tabular-nums hover:underline"
                  href="https://wa.me/6289513259281"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WA: +62 895-1325-9281
                  <span className="sr-only"> (membuka WhatsApp di tab baru)</span>
                </a>
                <a className="block break-all hover:text-white" href="mailto:solusicerdasinfratech@gmail.com">
                  solusicerdasinfratech@gmail.com
                </a>
              </div>
              <div className="pt-3 text-sm leading-snug border-t border-slate-800">
                <span className="block text-slate-400">Lead Author &amp; Consultant</span>
                <span className="block text-slate-200 font-semibold">Gilang Maulana Bilhaq, S.Kom.</span>
                <span className="block text-slate-400">Principal Consultant &amp; Lead Engineer</span>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-400">
            <p>© 2026 PT Solusi Cerdas Infrastructure Technology. Seluruh hak cipta dilindungi.</p>
            <nav aria-label="Tautan cepat" className="flex flex-wrap items-center gap-5">
              <a className={LINK_CLASS} href="#tentang">
                Nilai SMART
              </a>
              <a className={LINK_CLASS} href="#alur-kerja">
                Alur Kerja
              </a>
              <a className={LINK_CLASS} href="#faq">
                FAQ
              </a>
              <a className={LINK_CLASS} href="#kontak">
                Konsultasi B2B
              </a>
            </nav>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        aria-label="Konsultasi via WhatsApp (tab baru)"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white pl-4 pr-5 py-3 rounded-full shadow-lg transition-colors"
        href="https://wa.me/6289513259281?text=Halo%20SCI%20Tech,%20saya%20ingin%20konsultasi%20proyek%20teknologi."
        rel="noopener noreferrer"
        target="_blank"
      >
        <WhatsAppIcon />
        <span className="text-sm font-semibold">Konsultasi WA</span>
      </a>
    </>
  );
}
