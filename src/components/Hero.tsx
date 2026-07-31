'use client';

import { motion } from 'framer-motion';
import { Shield, ArrowRight, Activity, CheckCircle2, Globe, Lock, Cpu, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenRoleGate: () => void;
  activeRole: 'gov' | 'business' | 'overview';
}

export default function Hero({ onOpenRoleGate, activeRole }: HeroProps) {
  return (
    <section id="hero" className="relative min-h-[90vh] bg-[#F8FAFC] text-[#0A2540] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#0056D2_1px,transparent_1px)] opacity-10 [background-size:32px_32px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#0056D2]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Active Role & One-Line Pitch Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-gray-200 text-[#0056D2] shadow-sm text-xs font-mono font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#16A34A] animate-pulse" />
          <span>AEGIS • AI DECISION INTELLIGENCE PLATFORM FOR GLOBAL DPI</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-[#0A2540] max-w-5xl mx-auto mb-6 leading-tight">
          An AI Decision Intelligence Platform for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0056D2] via-blue-600 to-[#16A34A]">Global Digital Public Infrastructure</span>
        </h1>

        {/* User's Exact One-Line Pitch */}
        <p className="text-lg md:text-xl font-medium text-slate-700 max-w-4xl mx-auto mb-6 leading-relaxed">
          AEGIS is an AI Decision Intelligence Platform built on top of existing Digital Public Infrastructure (DPI) to enable secure, intelligent, and interoperable cross-border digital governance.
        </p>

        {/* Detailed Mission Subtitle */}
        <p className="text-sm md:text-base text-slate-600 max-w-4xl mx-auto mb-10 leading-relaxed font-sans">
          Instead of replacing existing government systems, AEGIS connects them through standardized APIs and uses a multi-agent AI system to analyze data from digital identity, payment networks, customs, immigration, trade, healthcare, logistics, and other trusted sources.
        </p>

        {/* CTA Actions & Role Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <button
            onClick={(e) => {
              e.preventDefault();
              const target = activeRole === 'gov' ? 'government' : activeRole === 'business' ? 'aegis-connect' : 'architecture-pipeline';
              const element = document.getElementById(target);
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="bg-[#0056D2] hover:bg-blue-700 text-white font-mono font-bold text-sm py-4 px-8 rounded-xl shadow-lg transition-all flex items-center gap-2 uppercase tracking-wider"
          >
            <span>Explore {activeRole === 'gov' ? 'Government Command Center' : activeRole === 'business' ? 'AEGIS Connect Portal' : 'Full System Pipeline'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenRoleGate}
            className="bg-white hover:bg-gray-50 border border-gray-300 text-slate-700 shadow-sm font-mono text-sm py-4 px-6 rounded-xl transition-all flex items-center gap-2"
          >
            <Shield className="w-4 h-4 text-[#0056D2]" />
            <span>Switch Role (Active: {activeRole.toUpperCase()})</span>
          </button>
        </div>

        {/* 8 Connected DPI Pillars Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 max-w-6xl mx-auto">
          {[
            { label: 'Digital Identity', sub: 'Aadhaar / Singpass' },
            { label: 'Payment Networks', sub: 'UPI / PayNow' },
            { label: 'Customs Single Window', sub: 'Icegate / TradeNet' },
            { label: 'Immigration & Borders', sub: 'ePassports / ZKP' },
            { label: 'Cross-Border Trade', sub: 'CECA FTA Duty AI' },
            { label: 'Healthcare & Pharma', sub: 'Phytosanitary Certs' },
            { label: 'Logistics & Ports', sub: 'AIS Vessel Radar' },
            { label: 'Policy Simulation', sub: 'Igor Pro Wave Engine' }
          ].map((pillar, idx) => (
            <div key={idx} className="bg-white border border-gray-200 shadow-sm rounded-xl p-3 text-center">
              <span className="text-xs font-bold text-[#0A2540] block mb-0.5">{pillar.label}</span>
              <span className="text-[10px] text-slate-500 font-mono block">{pillar.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
