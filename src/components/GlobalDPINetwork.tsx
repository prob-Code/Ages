'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Shield, CreditCard, FileCheck, Layers, Server, Activity, CheckCircle, ArrowUpRight, Cpu } from 'lucide-react';

interface DPIRegion {
  id: string;
  name: string;
  flag: string;
  volume: string;
  identitySystems: string[];
  paymentSystems: string[];
  customsSystems: string[];
  status: string;
  latency: string;
}

const REGIONS: DPIRegion[] = [
  {
    id: 'asiapac',
    name: 'Asia-Pacific DPI Hub',
    flag: '🌏',
    volume: '$42.8B / Mo',
    identitySystems: ['India Aadhaar', 'Singapore Singpass', 'Vietnam VNeID', 'Japan My Number'],
    paymentSystems: ['India UPI', 'Singapore PayNow', 'Thailand PromptPay', 'Indonesia QRIS'],
    customsSystems: ['Indian Icegate AI', 'Singapore TradeNet', 'Vietnam VNACCS', 'Japan NACCS'],
    status: 'ACTIVE - 100% DPI SYNC',
    latency: '1.2s'
  },
  {
    id: 'europe',
    name: 'European Union DPI Hub',
    flag: '🇪🇺',
    volume: '$28.4B / Mo',
    identitySystems: ['eIDAS 2.0 Digital Wallet', 'Germany eID', 'Estonia e-Residency', 'FranceIdentité'],
    paymentSystems: ['TIPS Instant Payment', 'SEPA Instant Credit', 'Wero Wallet', 'iDEAL'],
    customsSystems: ['ATLAS Single Window', 'Delta IE Customs', 'Trade Trust EU Adapter', 'NCTS Pass'],
    status: 'ACTIVE - FEDERATED ZKP',
    latency: '1.4s'
  },
  {
    id: 'americas',
    name: 'Americas DPI Hub',
    flag: '🌎',
    volume: '$19.2B / Mo',
    identitySystems: ['US Login.gov / SAM', 'Brazil Gov.br ID', 'Mexico CURP Digital', 'Canada Verified.Me'],
    paymentSystems: ['Brazil Pix (Instant)', 'US FedNow / RTP', 'Mexico SPEI', 'Canada Interac Instant'],
    customsSystems: ['US ACE Customs', 'Brazil Siscomex', 'Mexico VUCEM', 'Canada CARM'],
    status: 'ACTIVE - LIVE BRIDGED',
    latency: '1.5s'
  },
  {
    id: 'mea',
    name: 'Middle East & Africa DPI Hub',
    flag: '🌍',
    volume: '$12.5B / Mo',
    identitySystems: ['UAE Pass', 'Saudi Digital ID (Nafath)', 'Kenya Huduma Namba', 'Nigeria NIN'],
    paymentSystems: ['UAE Aani / Buna', 'PAPSS Pan-African Settlement', 'Kenya M-Pesa', 'Nigeria NIBSS Instant'],
    customsSystems: ['Dubai Trade Single Window', 'Saudi FASAH Portal', 'Kenya SIMBA Customs', 'Ghana ICUMS'],
    status: 'ACTIVE - PAPSS INTEGRATED',
    latency: '1.8s'
  }
];

export default function GlobalDPINetwork() {
  const [selectedRegion, setSelectedRegion] = useState<DPIRegion>(REGIONS[0]);
  const [activePillar, setActivePillar] = useState<'all' | 'identity' | 'payments' | 'customs'>('all');

  return (
    <section id="dpi-network" className="py-24 bg-[#0A2540] text-white relative overflow-hidden">
      {/* Radial Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(#0056D2_1px,transparent_1px)] opacity-10 [background-size:28px_28px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0056D2]/20 border border-[#0056D2]/40 text-[#60A5FA] text-xs font-mono font-semibold uppercase tracking-wider mb-4">
            <Globe className="w-3.5 h-3.5" />
            International DPI Standard • Universal Interoperability
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Global Digital Public Infrastructure Grid
          </h2>
          <p className="text-base md:text-lg text-slate-300">
            AEGIS unifies National Digital Identity, Real-Time Payment Rails, and Automated Customs Single Windows into a single open global framework.
          </p>
        </div>

        {/* 3 Core DPI Pillars Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div 
            onClick={() => setActivePillar('identity')}
            className={`p-6 rounded-2xl border transition-all cursor-pointer ${
              activePillar === 'identity' || activePillar === 'all'
                ? 'bg-[#06182B] border-[#0056D2] shadow-xl ring-2 ring-[#0056D2]/30'
                : 'bg-[#06182B]/50 border-slate-800 opacity-60'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-[#0056D2]/20 text-[#60A5FA] flex items-center justify-center mb-4">
              <Shield className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono text-[#60A5FA] font-bold uppercase tracking-wider">Pillar I</span>
            <h3 className="text-xl font-bold text-white mt-1 mb-2">Federated Digital Identity</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Zero-Knowledge Proof (ZKP) identity bridges connecting Aadhaar, Singpass, eIDAS 2.0, UAE Pass, and Login.gov.
            </p>
          </div>

          <div 
            onClick={() => setActivePillar('payments')}
            className={`p-6 rounded-2xl border transition-all cursor-pointer ${
              activePillar === 'payments' || activePillar === 'all'
                ? 'bg-[#06182B] border-emerald-500 shadow-xl ring-2 ring-emerald-500/30'
                : 'bg-[#06182B]/50 border-slate-800 opacity-60'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
              <CreditCard className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">Pillar II</span>
            <h3 className="text-xl font-bold text-white mt-1 mb-2">Bilateral Payment Bridges</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Sub-2-second cross-border clearing connecting UPI, PayNow, Pix, FedNow, TIPS, and M-Pesa with 85% lower FX fees.
            </p>
          </div>

          <div 
            onClick={() => setActivePillar('customs')}
            className={`p-6 rounded-2xl border transition-all cursor-pointer ${
              activePillar === 'customs' || activePillar === 'all'
                ? 'bg-[#06182B] border-purple-500 shadow-xl ring-2 ring-purple-500/30'
                : 'bg-[#06182B]/50 border-slate-800 opacity-60'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-4">
              <FileCheck className="w-6 h-6" />
            </div>
            <span className="text-xs font-mono text-purple-400 font-bold uppercase tracking-wider">Pillar III</span>
            <h3 className="text-xl font-bold text-white mt-1 mb-2">Automated Customs Single Window</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              WCO Data Model alignment and TradeTrust document tokenization reducing customs latency from 72h down to 3.5h.
            </p>
          </div>
        </div>

        {/* Global DPI Region Inspector Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Region Tabs (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-2">SELECT GLOBAL DPI HUB</span>
            {REGIONS.map((r) => {
              const isSelected = selectedRegion.id === r.id;
              return (
                <div
                  key={r.id}
                  onClick={() => setSelectedRegion(r)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#0056D2] border-[#0056D2] text-white shadow-lg'
                      : 'bg-[#06182B] border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{r.flag}</span>
                    <div>
                      <h4 className="font-bold text-sm">{r.name}</h4>
                      <span className="text-[11px] opacity-80 font-mono">{r.volume}</span>
                    </div>
                  </div>
                  <ArrowUpRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-0.5 -translate-y-0.5' : 'opacity-40'}`} />
                </div>
              );
            })}
          </div>

          {/* Region Telemetry Panel (8 cols) */}
          <div className="lg:col-span-8 bg-[#06182B] border border-slate-700 rounded-2xl p-6 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selectedRegion.flag}</span>
                <div>
                  <span className="text-xs font-mono text-[#60A5FA] uppercase">{selectedRegion.name}</span>
                  <h3 className="text-xl font-bold text-white">Federated Interoperability Protocol</h3>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2.5 py-1 rounded block">
                  {selectedRegion.status}
                </span>
                <span className="text-[10px] text-slate-400 font-mono mt-1 block">Latency: {selectedRegion.latency}</span>
              </div>
            </div>

            {/* 3 Systems Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Identity Systems */}
              <div className="bg-[#0A2540] p-4 rounded-xl border border-slate-800">
                <span className="text-xs font-mono font-bold text-[#60A5FA] uppercase block mb-3 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" /> Identity Rails
                </span>
                <ul className="space-y-2 text-xs">
                  {selectedRegion.identitySystems.map((sys, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0056D2]" />
                      {sys}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Payment Systems */}
              <div className="bg-[#0A2540] p-4 rounded-xl border border-slate-800">
                <span className="text-xs font-mono font-bold text-emerald-400 uppercase block mb-3 flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5" /> Payment Rails
                </span>
                <ul className="space-y-2 text-xs">
                  {selectedRegion.paymentSystems.map((sys, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {sys}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Customs Systems */}
              <div className="bg-[#0A2540] p-4 rounded-xl border border-slate-800">
                <span className="text-xs font-mono font-bold text-purple-400 uppercase block mb-3 flex items-center gap-1.5">
                  <FileCheck className="w-3.5 h-3.5" /> Customs Single Window
                </span>
                <ul className="space-y-2 text-xs">
                  {selectedRegion.customsSystems.map((sys, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-slate-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      {sys}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Banner */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-[#60A5FA]" /> Open API Adapter Standard: ISO 20022 / WCO Data Model 4.0
              </span>
              <span className="text-emerald-400 font-semibold">100% Interoperable</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
