'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, ShieldCheck, Cpu, Monitor, Smartphone, ArrowRight, Play, RefreshCw, CheckCircle2, Zap, AlertTriangle, Layers } from 'lucide-react';

interface AgentInfo {
  id: string;
  name: string;
  role: string;
  status: string;
  confidence: string;
  logs: string[];
}

const AGENTS: AgentInfo[] = [
  {
    id: 'compliance',
    name: 'Compliance & Regulatory Agent',
    role: 'HS Code Match & FTA Duty Optimizer',
    status: 'ACTIVE',
    confidence: '99.4%',
    logs: [
      'HS Code 8542.31.00 matched with 99.8% precision.',
      'India-Singapore CECA FTA preferential tariff applied (0% duty).',
      'Certificate of Origin cryptographic hash verified.'
    ]
  },
  {
    id: 'fraud',
    name: 'Fraud & Anomaly Agent',
    role: 'Trade Misinvoicing & Shell Company Radar',
    status: 'ACTIVE',
    confidence: '99.9%',
    logs: [
      'Invoice unit value ($105k) checked against historical corridor median.',
      'Aadhaar ZKP token & Singpass UEN merchant reputation score: PASS.',
      '0 Sanction matches found across OFAC & UN watchlists.'
    ]
  },
  {
    id: 'fx',
    name: 'Dynamic FX & Pricing Agent',
    role: 'Bilateral Payment Rail & Fee Minimizer',
    status: 'ACTIVE',
    confidence: '99.7%',
    logs: [
      'UPI ↔ PayNow liquidity bridge locked at S$ 1.00 = ₹61.80.',
      'FX fee calculated at 0.3% vs traditional 2.8% wire fee.',
      'Tokenized merchant settlement queued (< 2s).'
    ]
  },
  {
    id: 'supply_chain',
    name: 'Supply Chain & Risk Agent',
    role: 'Port Congestion & Route Optimizer',
    status: 'ACTIVE',
    confidence: '98.6%',
    logs: [
      'AIS Maritime Telemetry: Vessel MV Maersk Singapore tracked.',
      'Transit route: Chennai Port ➔ Pasir Panjang Terminal (3.2 days).',
      'Zero port congestion delay predicted at Singapore customs.'
    ]
  },
  {
    id: 'policy',
    name: 'Policy Simulation Agent',
    role: 'Macroeconomic & Revenue Forecasting',
    status: 'ACTIVE',
    confidence: '99.1%',
    logs: [
      'Simulated MSME export surge: +14.2% YoY.',
      'Customs revenue impact: -0.2% offset by high trade volume.',
      'Government trade surveillance alert score: LOW (12/100).'
    ]
  }
];

export default function ArchitecturePipeline() {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [isSimulatingFlow, setIsSimulatingFlow] = useState<boolean>(false);
  const [selectedAgent, setSelectedAgent] = useState<AgentInfo>(AGENTS[0]);

  const handleSimulateFlow = () => {
    setIsSimulatingFlow(true);
    setActiveStage(1);

    setTimeout(() => setActiveStage(2), 700);
    setTimeout(() => setActiveStage(3), 1400);
    setTimeout(() => {
      setActiveStage(4);
      setIsSimulatingFlow(false);
    }, 2100);
  };

  return (
    <section id="architecture-pipeline" className="py-24 bg-[#F8FAFC] text-slate-800 relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#0056D2_1px,transparent_1px)] opacity-10 [background-size:28px_28px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 border border-blue-300 text-[#0056D2] text-xs font-mono font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            End-to-End System Pipeline • Live Flow Simulator
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3 text-slate-900">
            Data Sources ➔ API Gateway ➔ Multi-Agent AI System ➔ User Applications
          </h2>
          <p className="text-sm md:text-base text-slate-600">
            Experience how raw multi-agency data flows through the secure gateway into the Multi-Agent AI System to power the Government Dashboard and AEGIS Connect.
          </p>
        </div>

        {/* Live Simulation Control Button */}
        <div className="flex justify-center mb-12">
          <button
            onClick={handleSimulateFlow}
            disabled={isSimulatingFlow}
            className="bg-[#0056D2] hover:bg-blue-600 text-white font-mono font-bold text-sm py-3.5 px-6 rounded-xl shadow-xl transition-all flex items-center gap-3 uppercase tracking-wider"
          >
            {isSimulatingFlow ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-emerald-300" />
                Simulating Transaction Pipeline...
              </>
            ) : (
              <>
                <Play className="w-4 h-4 text-emerald-300 fill-emerald-300" />
                Inject Live Data Packet (Data Sources ➔ Applications)
              </>
            )}
          </button>
        </div>

        {/* 4 Pipeline Stages (Horizontal Connected Graphic) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16 relative">
          {/* Stage 1: Data Sources */}
          <div className={`p-5 rounded-2xl border transition-all duration-300 relative ${
            activeStage === 1 || activeStage === 4
              ? 'bg-blue-50 border-blue-400 ring-2 ring-blue-300 shadow-xl'
              : 'bg-white border-slate-200 opacity-90 shadow-sm'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold text-[#0056D2] uppercase tracking-wider">STAGE 1</span>
              <Database className="w-5 h-5 text-[#0056D2]" />
            </div>
            <h3 className="font-bold text-base text-slate-800 mb-2">Data Sources</h3>
            <ul className="space-y-1.5 text-xs text-slate-600 font-sans">
              <li className="flex items-center gap-1.5">● Customs ICEGATE / TradeNet</li>
              <li className="flex items-center gap-1.5">● Identity (Aadhaar / Singpass)</li>
              <li className="flex items-center gap-1.5">● Payment Rails (UPI / PayNow)</li>
              <li className="flex items-center gap-1.5">● AIS Maritime Vessel Telemetry</li>
            </ul>
          </div>

          {/* Stage 2: API Gateway */}
          <div className={`p-5 rounded-2xl border transition-all duration-300 relative ${
            activeStage === 2 || activeStage === 4
              ? 'bg-purple-50 border-purple-400 ring-2 ring-purple-300 shadow-xl'
              : 'bg-white border-slate-200 opacity-90 shadow-sm'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold text-purple-600 uppercase tracking-wider">STAGE 2</span>
              <ShieldCheck className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-bold text-base text-slate-800 mb-2">API Gateway</h3>
            <ul className="space-y-1.5 text-xs text-slate-600 font-sans">
              <li className="flex items-center gap-1.5">● ZKP Tokenization Engine</li>
              <li className="flex items-center gap-1.5">● ISO 20022 Data Adapters</li>
              <li className="flex items-center gap-1.5">● AES-256 Encrypted Gateway</li>
              <li className="flex items-center gap-1.5">● 142k Requests/Sec Rate Limiter</li>
            </ul>
          </div>

          {/* Stage 3: Multi-Agent AI System */}
          <div className={`p-5 rounded-2xl border transition-all duration-300 relative ${
            activeStage === 3 || activeStage === 4
              ? 'bg-emerald-50 border-emerald-400 ring-2 ring-emerald-300 shadow-xl'
              : 'bg-white border-slate-200 opacity-90 shadow-sm'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-wider">STAGE 3</span>
              <Cpu className="w-5 h-5 text-emerald-600 animate-pulse" />
            </div>
            <h3 className="font-bold text-base text-slate-800 mb-2">Multi-Agent AI</h3>
            <ul className="space-y-1.5 text-xs text-slate-600 font-sans">
              <li className="flex items-center gap-1.5">● Compliance Agent</li>
              <li className="flex items-center gap-1.5">● Fraud & Anomaly Agent</li>
              <li className="flex items-center gap-1.5">● FX & Settlement Agent</li>
              <li className="flex items-center gap-1.5">● Risk & Supply Chain Agent</li>
            </ul>
          </div>

          {/* Stage 4: Government Dashboard & AEGIS Connect */}
          <div className={`p-5 rounded-2xl border transition-all duration-300 relative ${
            activeStage === 4
              ? 'bg-blue-50 border-blue-400 ring-2 ring-blue-300 shadow-xl'
              : 'bg-white border-slate-200 opacity-90 shadow-sm'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold text-blue-600 uppercase tracking-wider">STAGE 4</span>
              <div className="flex gap-1">
                <Monitor className="w-4 h-4 text-blue-600" />
                <Smartphone className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
            <h3 className="font-bold text-base text-slate-800 mb-2">User Applications</h3>
            <ul className="space-y-1.5 text-xs text-slate-600 font-sans">
              <li className="flex items-center gap-1.5 text-blue-700 font-semibold">● Government Intelligence Dashboard</li>
              <li className="flex items-center gap-1.5 text-emerald-700 font-semibold">● AEGIS Connect Mobile App</li>
              <li className="flex items-center gap-1.5">● Automated Customs Release</li>
              <li className="flex items-center gap-1.5">● PayNow Instant Settlement</li>
            </ul>
          </div>
        </div>

        {/* Multi-Agent AI System Inspector Panel */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xl">
          <div className="flex justify-between items-center mb-6 border-b border-slate-200 pb-4">
            <div>
              <span className="text-[10px] font-mono text-emerald-700 uppercase tracking-wider block">
                STAGE 3 MULTI-AGENT AI SYSTEM INSPECTOR
              </span>
              <h3 className="text-xl font-bold text-slate-800">5 Orchestrated Autonomous Agents</h3>
            </div>
            <span className="text-xs font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded">
              ● REAL-TIME NEURAL TELEMETRY
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Agent Selector List (5 cols) */}
            <div className="lg:col-span-5 space-y-2.5">
              {AGENTS.map((agent) => {
                const isSelected = selectedAgent.id === agent.id;
                return (
                  <div
                    key={agent.id}
                    onClick={() => setSelectedAgent(agent)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#0056D2] border-[#0056D2] text-white shadow-lg'
                        : 'bg-[#F1F5F9] border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-xs">{agent.name}</h4>
                      <span className="text-[10px] opacity-80 font-mono block">{agent.role}</span>
                    </div>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {agent.confidence}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Active Agent Log Output (7 cols) */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
                <span className="text-emerald-700 font-bold uppercase">{selectedAgent.name} {'//'} LIVE REASONING LOG</span>
                <span className="text-[10px] text-slate-500">STATUS: {selectedAgent.status}</span>
              </div>

              <div className="space-y-2.5">
                {selectedAgent.logs.map((log, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-white p-2.5 rounded border border-slate-200">
                    <Zap className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{log}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 flex justify-between items-center text-[10px] text-slate-500">
                <span>Output Delivered To: Government Dashboard & AEGIS Connect</span>
                <span className="text-emerald-700 font-bold">Latency: 14ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
