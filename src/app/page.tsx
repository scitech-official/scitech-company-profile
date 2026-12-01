"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SmartValues from "@/components/SmartValues";
import ServicesSection from "@/components/ServicesSection";
import HydraShowcase from "@/components/HydraShowcase";
import PortfolioSection from "@/components/PortfolioSection";
import WorkflowSection from "@/components/WorkflowSection";
import ComplianceSection from "@/components/ComplianceSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import CompanyProfileModal from "@/components/CompanyProfileModal";
import DatasheetModal from "@/components/DatasheetModal";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("beranda");

  // Modals
  const [showCompanyProfileModal, setShowCompanyProfileModal] = useState(false);
  const [showDatasheetModal, setShowDatasheetModal] = useState(false);

  // Header shadow on scroll & Active Nav ScrollSpy
  useEffect(() => {
    const onScroll = () => {
      setHeaderScrolled(window.scrollY > 20);

      // ScrollSpy Detection
      const sectionIds = ["kontak", "faq", "alur-kerja", "portofolio", "produk", "layanan", "tentang"];
      const scrollPos = window.scrollY + 200;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(id);
          return;
        }
      }
      setActiveNav("beranda");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <SmoothScroll />
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-slate-900 focus:text-white focus:text-sm focus:font-semibold"
      >
        Lewati ke konten utama
      </a>
      <Navbar
        headerScrolled={headerScrolled}
        activeNav={activeNav}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onOpenCompanyProfile={() => setShowCompanyProfileModal(true)}
      />

      <main id="konten" tabIndex={-1} className="focus:outline-none">
        <Hero onOpenCompanyProfile={() => setShowCompanyProfileModal(true)} />
        <SmartValues />
        <ServicesSection />
        <HydraShowcase onOpenDatasheet={() => setShowDatasheetModal(true)} />
        <PortfolioSection />
        <WorkflowSection />
        <ComplianceSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />

      {showCompanyProfileModal && (
        <CompanyProfileModal onClose={() => setShowCompanyProfileModal(false)} />
      )}

      {showDatasheetModal && <DatasheetModal onClose={() => setShowDatasheetModal(false)} />}
    </>
  );
}
