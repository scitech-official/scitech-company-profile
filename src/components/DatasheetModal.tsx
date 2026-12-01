"use client";

import { useId } from "react";
import Modal from "@/components/Modal";
import Icon from "@/components/Icon";

interface DatasheetModalProps {
  onClose: () => void;
}

const SPECS: [string, string][] = [
  ["Microcontroller", "ESP32 Dual-Core Xtensa LX6 @ 240 MHz"],
  ["Operating System", "FreeRTOS Deterministic Multi-Threading"],
  ["Display Panel", "LCD Monokrom Alfanumerik 16×2 Karakter"],
  ["Manual Input", "Keypad Matrix 4×4 Polimer Kontak Tahan Lama"],
  ["Konektivitas Nirkabel", "WiFi 802.11 b/g/n, Bluetooth v4.2 BR/EDR & BLE"],
  ["Protokol Industri", "Modbus RTU / TCP, MQTT over TLS, HTTP REST API"],
  ["Proteksi Enclosure", "Polimer Weatherproof IP67 Tahan Air & Partikel Debu"],
  ["Power Supply", "DC 12V / 24V Adaptif (Dukungan Solar Panel DC-DC)"],
  ["I/O Channels", "8 Relay Outputs, 4 ADC Inputs (4-20mA / 0-5V), RS485 Port"],
  ["Garansi Purna-Jual", "6 Bulan Ganti Unit Fisik + 12 Bulan Dukungan Firmware"],
];

export default function DatasheetModal({ onClose }: DatasheetModalProps) {
  const titleId = useId();

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      <div className="bg-slate-900 text-white rounded-2xl shadow-xl border border-slate-700 overflow-hidden">
        {/* Header */}
        <div className="p-6 sm:p-8 bg-slate-800/80 border-b border-slate-700 flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-brand-orange">Spesifikasi Perangkat Keras</p>
            <h2 id={titleId} className="text-xl sm:text-2xl font-semibold">
              HYDRA 01 Edge Industrial Controller
            </h2>
            <p className="text-sm text-slate-400">Arsitektur Otomasi Irigasi &amp; Telemetri Sensor Lapangan</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup spesifikasi HYDRA"
            className="w-9 h-9 rounded-full bg-slate-700 hover:bg-slate-600 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <Icon name="x" />
          </button>
        </div>

        {/* Spec table */}
        <div className="p-6 sm:p-8 max-h-[55vh] overflow-y-auto">
          <table className="w-full text-left border-collapse text-sm">
            <caption className="sr-only">Spesifikasi teknis HYDRA 01</caption>
            <tbody>
              {SPECS.map(([label, val], idx) => (
                <tr key={label} className={idx % 2 === 0 ? "bg-slate-800/40" : undefined}>
                  <th
                    scope="row"
                    className="py-2.5 px-3 font-medium text-slate-400 border-b border-slate-800 w-2/5 align-top"
                  >
                    {label}
                  </th>
                  <td className="py-2.5 px-3 text-white border-b border-slate-800 w-3/5 font-mono text-[13px]">
                    {val}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Actions */}
        <div className="p-5 sm:p-6 bg-slate-800/80 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">Siap diintegrasikan ke lahan pertanian atau fasilitas industri</p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-full border border-slate-600 text-sm font-medium text-slate-300 hover:bg-slate-700 cursor-pointer"
            >
              Tutup
            </button>
            <a
              href="https://wa.me/6289513259281?text=Halo%20SCI%20Tech,%20saya%20ingin%20jadwalkan%20PoC%20dan%20pembelian%20unit%20HYDRA%20Industrial%20Controller."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-brand-orange-ink hover:bg-brand-orange-ink-hover text-sm font-semibold text-white transition-colors flex items-center gap-1.5"
            >
              Pesan Unit HYDRA
              <Icon name="arrow-up-right" />
              <span className="sr-only">(membuka WhatsApp di tab baru)</span>
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}
