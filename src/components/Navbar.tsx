"use client";

import { useEffect } from "react";
import Image from "next/image";
import Icon from "@/components/Icon";

interface NavbarProps {
  headerScrolled: boolean;
  activeNav: string;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  onOpenCompanyProfile: () => void;
}

const NAV_ITEMS = [
  { label: "Layanan", href: "#layanan", id: "layanan" },
  { label: "Produk", href: "#produk", id: "produk" },
  { label: "Portofolio", href: "#portofolio", id: "portofolio" },
  { label: "Alur Kerja", href: "#alur-kerja", id: "alur-kerja" },
  { label: "FAQ", href: "#faq", id: "faq" },
  { label: "Kontak", href: "#kontak", id: "kontak" },
];

const WA_URL =
  "https://wa.me/6289513259281?text=Halo%20SCI%20Tech,%20saya%20ingin%20konsultasikan%20proyek%20teknologi.";

export default function Navbar({
  headerScrolled,
  activeNav,
  mobileMenuOpen,
  setMobileMenuOpen,
  onOpenCompanyProfile,
}: NavbarProps) {
  // Esc closes the mobile menu.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-colors duration-300 ${
        headerScrolled ? "border-slate-200" : "border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Brand Logo */}
          <a aria-label="SCI Tech, kembali ke atas" className="flex items-center gap-2" href="#">
            <span className="relative h-9 w-9 shrink-0">
              <Image src="/Group 6.png" alt="" fill className="object-contain" priority />
            </span>
            <span className="relative h-6 w-32 shrink-0">
              <Image src="/Group 14.png" alt="" fill className="object-contain" priority />
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative py-1 text-sm transition-colors ${
                    isActive ? "text-slate-900 font-semibold" : "text-slate-600 font-medium hover:text-slate-900"
                  }`}
                  href={item.href}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-0 w-full h-0.5 bg-brand-orange rounded-full animate-fade-in"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenCompanyProfile}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-sm font-medium transition-colors hover:bg-slate-50 cursor-pointer"
            >
              <Icon name="file-text" />
              Company Profile
            </button>
            <a
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-brand-orange-ink hover:bg-brand-orange-ink-hover transition-colors"
              href={WA_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              Konsultasi Proyek
              <Icon name="arrow-up-right" />
              <span className="sr-only">(membuka WhatsApp di tab baru)</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenCompanyProfile}
              aria-label="Lihat company profile"
              className="p-2.5 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Icon name="file-text" className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer transition-colors"
            >
              <Icon name={mobileMenuOpen ? "x" : "menu"} className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-nav" className="lg:hidden py-4 border-t border-slate-100 animate-fade-in">
            <nav aria-label="Navigasi utama (seluler)" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-base transition-colors ${
                      isActive ? "bg-orange-50 text-slate-900 font-semibold" : "text-slate-700 font-medium hover:bg-slate-50"
                    }`}
                    href={item.href}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
            <div className="pt-4 mt-3 border-t border-slate-100 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCompanyProfile();
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
              >
                <Icon name="file-text" />
                Lihat Company Profile
              </button>
              <a
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-brand-orange-ink hover:bg-brand-orange-ink-hover text-white text-sm font-semibold transition-colors"
                href={WA_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                Konsultasikan Proyek Anda
                <Icon name="arrow-up-right" />
                <span className="sr-only">(membuka WhatsApp di tab baru)</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
