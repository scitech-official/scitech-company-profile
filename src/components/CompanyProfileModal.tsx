"use client";

import { useId } from "react";
import Modal from "@/components/Modal";
import Icon from "@/components/Icon";

interface CompanyProfileModalProps {
  onClose: () => void;
}

const PILLARS = [
  "Pengembangan Software Cloud & ERP",
  "Unit Perangkat Keras HYDRA IoT Controller",
  "Computer Vision & Model NLP Terapan",
  "Pipeline Analisis Data & Dasbor BI",
];

export default function CompanyProfileModal({ onClose }: CompanyProfileModalProps) {
  const titleId = useId();

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="p-6 sm:p-8 bg-slate-900 text-white flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-brand-orange">Dokumen Resmi B2B</p>
            <h2 id={titleId} className="text-xl sm:text-2xl font-bold">
              Profil Perusahaan SCI Tech
            </h2>
            <p className="text-sm text-slate-300">
              PT Solusi Cerdas Infrastructure Technology · Jember, Jawa Timur
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup profil perusahaan"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <Icon name="x" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 text-sm text-slate-600 max-h-[55vh] overflow-y-auto">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-1">Tentang Organisasi</h3>
            <p className="leading-relaxed">
              SCI Tech adalah startup konsultan teknologi dan rekayasa data independen yang beroperasi dari Jember,
              Jawa Timur. Menghadirkan solusi arsitektur hulu-ke-hilir mulai dari perancangan sirkuit perangkat keras
              IoT, otomasi smart farming, audit algoritma AI, hingga pembangunan software skala enterprise.
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div>
              <dt className="text-xs font-semibold text-slate-500">Kantor &amp; Lab</dt>
              <dd className="font-semibold text-slate-800 mt-0.5">Jl. Raden Patah VI No. 90, Jember</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500">Lead Consultant</dt>
              <dd className="font-semibold text-slate-800 mt-0.5">Gilang Maulana Bilhaq, S.Kom.</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500">Fokus Pasar</dt>
              <dd className="font-semibold text-slate-800 mt-0.5">B2B, Sektor Publik &amp; Agrikultur</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-slate-500">Kerahasiaan</dt>
              <dd className="font-semibold text-emerald-700 mt-0.5">Perjanjian Kerahasiaan (NDA) Tersedia</dd>
            </div>
          </dl>

          <div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Pilar Rekayasa Utama</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PILLARS.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <Icon name="check" className="w-4 h-4 mt-0.5 text-brand-blue-ink" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="p-5 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">Berkas PDF lengkap dikirim melalui WhatsApp</p>
          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full border border-slate-300 text-sm font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              Tutup
            </button>
            <a
              href="https://wa.me/6289513259281?text=Halo%20SCI%20Tech,%20mohon%20kirimkan%20dokumen%20PDF%20Company%20Profile%20dan%20Portofolio%20Lengkap."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-brand-orange-ink hover:bg-brand-orange-ink-hover text-sm font-semibold text-white transition-colors flex items-center gap-1.5"
            >
              Minta Berkas PDF via WA
              <Icon name="arrow-up-right" />
              <span className="sr-only">(membuka WhatsApp di tab baru)</span>
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}
