"use client";

import { useId, useState } from "react";
import { useInView } from "@/hooks/useInView";
import Icon, { WhatsAppIcon } from "@/components/Icon";

const INPUT_CLASS =
  "w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-base sm:text-sm transition-colors";
const LABEL_CLASS = "block text-sm font-semibold text-slate-700 mb-1.5";

export default function ContactSection() {
  const { ref: kontakAnimRef, inView: kontakAnimInView } = useInView(0.15);
  const id = useId();

  const [formMode, setFormMode] = useState<"wa" | "email">("wa");
  const [formNama, setFormNama] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formWa, setFormWa] = useState("");
  const [formLayanan, setFormLayanan] = useState("Pengembangan Software (Enterprise ERP & Cloud)");
  const [formTimeline, setFormTimeline] = useState("Segera (< 1 Bulan)");
  const [formCatatan, setFormCatatan] = useState("");
  const [formSubmittedEmail, setFormSubmittedEmail] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formMode === "wa") {
      const pesan = `Halo SCI Tech, saya ${formNama} (${formEmail}) dari perusahaan/instansi.
Saya ingin konsultasi proyek:
- Layanan: ${formLayanan}
- Target Timeline: ${formTimeline}
- Catatan: ${formCatatan ? formCatatan : "Mohon dihubungi untuk pembahasan teknis awal."}
Nomor kontak: ${formWa}`;

      window.open(`https://wa.me/6289513259281?text=${encodeURIComponent(pesan)}`, "_blank");
    } else {
      setFormSubmittedEmail(true);
      const subject = encodeURIComponent(`[RFP Proyek B2B] Permintaan Konsultasi Teknis - ${formNama}`);
      const body = encodeURIComponent(`Yth. Tim Rekayasa PT Solusi Cerdas Infrastructure Technology (SCI Tech),

Saya bermaksud mengajukan permintaan konsultasi teknis / Request for Proposal (RFP) dengan rincian sebagai berikut:

Nama & Instansi : ${formNama}
Email Resmi     : ${formEmail}
Nomor WhatsApp  : ${formWa}
Pilar Layanan   : ${formLayanan}
Target Timeline : ${formTimeline}

Kebutuhan Singkat:
${formCatatan || "Mohon dikirimkan proposal teknis awal, Project Charter, serta estimasi alokasi waktu."}

Atas perhatian dan kerja samanya, saya ucapkan terima kasih.`);

      window.location.href = `mailto:solusicerdasinfratech@gmail.com?subject=${subject}&body=${body}`;
    }
  };

  return (
    <section ref={kontakAnimRef} className="py-24 bg-white" id="kontak">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Direct Info */}
          <div className={`space-y-8 ${kontakAnimInView ? "animate-fade-in-left" : "reveal-hidden"}`}>
            <div className="space-y-4">
              <p className="text-sm font-semibold text-brand-orange-ink">Mulai Kolaborasi Strategis</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                Diskusikan Kebutuhan Rekayasa Sistem Anda Bersama Kami
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Apakah Anda merencanakan otomatisasi pertanian dengan kontroler IoT, pembangunan portal software
                enterprise, maupun pipeline AI analitik—tim rekayasa SCI Tech siap membantu memetakan solusi optimalnya.
              </p>
            </div>

            <ul className="space-y-4 pt-2">
              <li>
                <a
                  href="https://wa.me/6289513259281?text=Halo%20SCI%20Tech,%20saya%20ingin%20konsultasi%20proyek."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-xl border border-slate-200 bg-[#f8f9fb] hover:bg-white hover:border-slate-300 transition-colors flex items-center gap-4"
                >
                  <span className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <WhatsAppIcon />
                  </span>
                  <span>
                    <span className="block text-sm text-slate-500">WhatsApp (respon cepat)</span>
                    <span className="block text-base font-bold text-slate-900 mt-0.5 tabular-nums">
                      +62 895-1325-9281
                    </span>
                    <span className="block text-sm text-slate-500">Senin – Sabtu, 08.00 – 17.00 WIB</span>
                  </span>
                  <span className="sr-only">(membuka WhatsApp di tab baru)</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:solusicerdasinfratech@gmail.com?subject=Inquiry%20Proyek%20SCI%20Tech"
                  className="p-5 rounded-xl border border-slate-200 bg-[#f8f9fb] hover:bg-white hover:border-slate-300 transition-colors flex items-center gap-4"
                >
                  <span className="w-12 h-12 rounded-lg bg-blue-50 text-brand-blue-ink flex items-center justify-center">
                    <Icon name="mail" className="w-5 h-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-slate-500">Email Resmi Perusahaan</span>
                    <span className="block text-base font-bold text-slate-900 mt-0.5 break-all">
                      solusicerdasinfratech@gmail.com
                    </span>
                    <span className="block text-sm text-slate-500">
                      Untuk pengiriman TOR, RFP, dan dokumen kerja sama resmi
                    </span>
                  </span>
                </a>
              </li>

              <li className="p-5 rounded-xl border border-slate-200 bg-[#f8f9fb] flex items-center gap-4">
                <span className="w-12 h-12 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center">
                  <Icon name="map-pin" className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-sm text-slate-500">Kantor Pusat Rekayasa</span>
                  <span className="block text-base font-bold text-slate-900 mt-0.5">Jember, Jawa Timur, Indonesia</span>
                  <span className="block text-sm text-slate-500">
                    Siap pengiriman &amp; instalasi on-site ke seluruh nusantara
                  </span>
                </span>
              </li>
            </ul>
          </div>

          {/* Right Column: Lead Form */}
          <div className={kontakAnimInView ? "animate-fade-in-right delay-200" : "reveal-hidden"}>
            <div className="p-7 sm:p-9 rounded-2xl border border-slate-200 bg-[#f8f9fb]">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Formulir Permintaan Konsultasi</h3>
                  <p className="text-sm text-slate-500 mt-1">Estimasi respon teknis dalam 1x24 jam kerja</p>
                </div>
                <div
                  role="group"
                  aria-label="Kirim permintaan melalui"
                  className="inline-flex p-1 rounded-lg bg-slate-200/80"
                >
                  {(
                    [
                      ["wa", "WhatsApp"],
                      ["email", "Email RFP"],
                    ] as const
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={formMode === mode}
                      onClick={() => setFormMode(mode)}
                      className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                        formMode === mode ? "bg-white text-slate-900 shadow-xs" : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label htmlFor={`${id}-nama`} className={LABEL_CLASS}>
                    Nama Lengkap &amp; Instansi / Perusahaan <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id={`${id}-nama`}
                    type="text"
                    required
                    autoComplete="name"
                    value={formNama}
                    onChange={(e) => setFormNama(e.target.value)}
                    placeholder="Contoh: Bpk. Hendra - PT Agro Makmur Nusantara"
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor={`${id}-email`} className={LABEL_CLASS}>
                      Email Kantor / Pribadi <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${id}-email`}
                      type="email"
                      required
                      autoComplete="email"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="nama@perusahaan.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label htmlFor={`${id}-wa`} className={LABEL_CLASS}>
                      Nomor WhatsApp Aktif <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={`${id}-wa`}
                      type="tel"
                      required
                      autoComplete="tel"
                      value={formWa}
                      onChange={(e) => setFormWa(e.target.value)}
                      placeholder="0812-XXXX-XXXX"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor={`${id}-layanan`} className={LABEL_CLASS}>
                    Pilar Layanan yang Diminati
                  </label>
                  <select
                    id={`${id}-layanan`}
                    value={formLayanan}
                    onChange={(e) => setFormLayanan(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    <option>Pengembangan Software (Enterprise ERP &amp; Cloud)</option>
                    <option>Kecerdasan Buatan (AI Vision, NLP, &amp; Model Prediktif)</option>
                    <option>Internet of Things (IoT SCADA &amp; HYDRA Controller)</option>
                    <option>Rekayasa Data &amp; Business Intelligence Lakehouse</option>
                    <option>Konsultasi End-to-End Multidisiplin</option>
                  </select>
                </div>

                <div>
                  <label htmlFor={`${id}-timeline`} className={LABEL_CLASS}>
                    Target Timeline Pengerjaan
                  </label>
                  <select
                    id={`${id}-timeline`}
                    value={formTimeline}
                    onChange={(e) => setFormTimeline(e.target.value)}
                    className={INPUT_CLASS}
                  >
                    <option>Segera (&lt; 1 Bulan)</option>
                    <option>Kuartal Ini (1 – 3 Bulan)</option>
                    <option>Perencanaan Strategis (&gt; 3 Bulan)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor={`${id}-catatan`} className={LABEL_CLASS}>
                    Ringkasan Kebutuhan Proyek (Opsional)
                  </label>
                  <textarea
                    id={`${id}-catatan`}
                    rows={3}
                    value={formCatatan}
                    onChange={(e) => setFormCatatan(e.target.value)}
                    placeholder="Jelaskan secara ringkas tantangan teknis atau tujuan sistem yang ingin dicapai..."
                    className={`${INPUT_CLASS} resize-none`}
                  />
                </div>

                <p className="text-sm text-slate-500">
                  <span aria-hidden="true">*</span> Wajib diisi
                </p>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-brand-orange-ink hover:bg-brand-orange-ink-hover text-white font-semibold text-base transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {formMode === "wa" ? "Kirim Pesan via WhatsApp Resmi" : "Kirimkan Permintaan RFP via Email"}
                  <Icon name="arrow-up-right" />
                </button>

                <p className="flex items-center justify-center gap-1.5 text-sm text-slate-500">
                  <Icon name="lock" className="w-3.5 h-3.5" />
                  Data Anda dilindungi klausul kerahasiaan &amp; tidak disebarluaskan.
                </p>

                <div role="status">
                  {formSubmittedEmail && (
                    <p className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm text-center">
                      Aplikasi email Anda telah dibuka. Silakan tekan tombol kirim pada pesan draf resmi tersebut.
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
