'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Database, Shield, Globe, Cpu, Activity, Repeat, Sliders, LineChart, CheckCircle2, RefreshCw, Terminal, Layers, Zap } from 'lucide-react';

interface NodeDetail {
  id: string;
  name: string;
  category: string;
  throughput: string;
  latency: string;
  status: string;
  icon: React.ElementType;
  color: string;
  border: string;
  description: string;
  metrics: { label: string; val: string }[];
}

const NODES: NodeDetail[] = [
  {
    id: 'core',
    name: 'AEGIS Decision Intelligence Core',
    category: 'AI Telemetry Engine',
    throughput: '142,000 events/sec',
    latency: '12ms',
    status: 'ACTIVE',
    icon: Cpu,
    color: 'text-blue-600',
    border: 'border-blue-500',
    description: 'Central neural orchestrator performing Igor Pro style scientific signal analysis, Gaussian peak fitting, and sub-second risk telemetry across global DPI nodes.',
    metrics: [
      { label: 'Signal-to-Noise Ratio (SNR)', val: '48.2 dB' },
      { label: 'Curve Fit Confidence (R²)', val: '0.9984' },
      { label: 'FFT Harmonic Resolution', val: '1024 points' }
    ]
  },
  {
    id: 'customs',
    name: 'Customs & Tariff Knowledge Graph',
    category: 'Regulatory Engine',
    throughput: '38,500 docs/min',
    latency: '18ms',
    status: 'ACTIVE',
    icon: Shield,
    color: 'text-emerald-600',
    border: 'border-emerald-500',
    description: 'Automated HS code classifier and real-time duty calculator synchronized with Indian Customs & Singapore TradeNet.',
    metrics: [
      { label: 'HS Code Match Rate', val: '99.4%' },
      { label: 'Duty Evasion Detection', val: '142 Flagged / Mo' },
      { label: 'Auto-Clearance Rate', val: '94.2%' }
    ]
  },
  {
    id: 'gateway',
    name: 'UPI-PayNow Cross-Border Gateway',
    category: 'Settlement Bridge',
    throughput: '$14.2M / 24h',
    latency: '1.2s',
    status: 'HEALTHY',
    icon: Repeat,
    color: 'text-[#0056D2]',
    border: 'border-[#0056D2]',
    description: 'Instant bilateral currency conversion and tokenized merchant clearing protocol backed by RBI and MAS digital corridors.',
    metrics: [
      { label: 'Forex Fee Reduction', val: '84%' },
      { label: 'Settlement Time', val: '< 2 Seconds' },
      { label: 'Fraud Shield Rate', val: '99.99%' }
    ]
  },
  {
    id: 'sanctions',
    name: 'Global Sanctions & AML Radar',
    category: 'Security Enforcer',
    throughput: '890k Entities Monitored',
    latency: '4ms',
    status: 'ACTIVE',
    icon: Globe,
    color: 'text-rose-600',
    border: 'border-rose-500',
    description: 'Sub-second sanction list matching across OFAC, UN Security Council, and FATF blacklists for international trade compliance.',
    metrics: [
      { label: 'Entity Resolution', val: 'Sub-5ms' },
      { label: 'False Positive Rate', val: '< 0.01%' },
      { label: 'Live Watchlist Sync', val: '24/7 Real-Time' }
    ]
  },
  {
    id: 'identity',
    name: 'Aadhaar-Singpass Identity Hub',
    category: 'Trust Layer',
    throughput: '12,800 Auth/hr',
    latency: '22ms',
    status: 'HEALTHY',
    icon: Database,
    color: 'text-purple-600',
    border: 'border-purple-500',
    description: 'Zero-Knowledge Proof (ZKP) identity verification bridge enabling seamless merchant onboarding without exposing raw PII.',
    metrics: [
      { label: 'ZKP Proof Generation', val: '140ms' },
      { label: 'Verified MSMEs', val: '12,847' },
      { label: 'Privacy Standard', val: 'WCAG 2.1 / ISO 27001' }
    ]
  }
];

export default function IntelligenceEngine() {
  const [selectedNode, setSelectedNode] = useState<NodeDetail>(NODES[0]);
  const [igorAnalysisTab, setIgorAnalysisTab] = useState<'fft' | 'gaussian' | 'latency'>('fft');
  const [noiseFilter, setNoiseFilter] = useState<boolean>(true);
  const [amplitude, setAmplitude] = useState<number>(4);

  return (
    <section id="intelligence-engine" className="py-24 bg-white text-[#0A2540] relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#0056D2_1px,transparent_1px)] opacity-5 [background-size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0056D2]/10 border border-[#0056D2]/20 text-[#0056D2] text-xs font-mono font-semibold uppercase tracking-wider mb-3">
            <Activity className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            WaveMetrics Igor Pro-Grade Telemetry • AEGIS Decision OS
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">
            AEGIS Data Intelligence & Igor Pro Scientific Engine
          </h2>
          <p className="text-sm md:text-base text-slate-600">
            Powered by Cross-Border Knowledge Graphs, Fourier Signal Processing, Gaussian Peak Fitting, and Real-Time Risk Synthesizers.
          </p>
        </div>

        {/* Top Topology Diagram Grid */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xl mb-12">
          <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-4">
            <div className="flex items-center gap-2">
              <Network className="w-5 h-5 text-[#0056D2]" />
              <span className="text-sm font-mono font-bold text-[#0A2540] uppercase">AEGIS FEDERATED TOPOLOGY MAP</span>
            </div>
            <span className="text-xs font-mono text-emerald-700 bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded">
              ● 5 ACTIVE PIPELINES ONLINE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
            {NODES.map((n) => {
              const isSelected = selectedNode.id === n.id;
              const IconComp = n.icon;
              return (
                <div
                  key={n.id}
                  onClick={() => setSelectedNode(n)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between min-h-[140px] relative overflow-hidden ${
                    isSelected
                      ? 'bg-[#0056D2] border-[#0056D2] text-white shadow-xl scale-105'
                      : 'bg-[#F8FAFC] border-gray-200 text-slate-600 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-white/20 text-white' : 'bg-white text-slate-600 shadow-sm'}`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                    }`}>
                      {n.status}
                    </span>
                  </div>

                  <div className="mt-3">
                    <h4 className="font-bold text-xs leading-tight mb-1">{n.name}</h4>
                    <span className="text-[10px] opacity-80 font-mono block">{n.throughput}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Panel: WaveMetrics Igor Pro Scientific Telemetry Analyzer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Igor Pro Waveform Analysis Terminal (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#0056D2]/30 rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-emerald-600" />
                <div>
                  <span className="text-[10px] font-mono text-emerald-600 uppercase tracking-widest block">
                    WAVEMETRICS IGOR PRO ANALYZER ENGINE
                  </span>
                  <h3 className="text-base font-bold text-[#0A2540] font-mono">
                    {selectedNode.name} Signal Spectrum
                  </h3>
                </div>
              </div>

              {/* Igor Analysis Tabs */}
              <div className="flex gap-1.5 bg-[#F8FAFC] p-1 rounded-xl border border-gray-200">
                <button
                  onClick={() => setIgorAnalysisTab('fft')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                    igorAnalysisTab === 'fft' ? 'bg-[#0056D2] text-white shadow-sm' : 'text-slate-500 hover:text-[#0A2540]'
                  }`}
                >
                  FFT Spectrum
                </button>
                <button
                  onClick={() => setIgorAnalysisTab('gaussian')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                    igorAnalysisTab === 'gaussian' ? 'bg-[#0056D2] text-white shadow-sm' : 'text-slate-500 hover:text-[#0A2540]'
                  }`}
                >
                  Gaussian Fit
                </button>
                <button
                  onClick={() => setIgorAnalysisTab('latency')}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                    igorAnalysisTab === 'latency' ? 'bg-[#0056D2] text-white shadow-sm' : 'text-slate-500 hover:text-[#0A2540]'
                  }`}
                >
                  DPI Latency
                </button>
              </div>
            </div>

            {/* Igor Pro Waveform SVG Visualization Box */}
            <div className="bg-[#F8FAFC] border border-gray-200 rounded-xl p-4 relative overflow-hidden shadow-inner">
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mb-2">
                <span>IGOR PRO WAVE: {selectedNode.id.toUpperCase()}_WAVE_01</span>
                <span className="text-emerald-600 font-bold">
                  {noiseFilter ? 'FILTER: Savitzky-Golay ON' : 'FILTER: RAW SIGNAL'}
                </span>
              </div>

              {/* Real-Time Waveform Graph Plot */}
              <div className="h-56 w-full relative flex items-center justify-center">
                <svg viewBox="0 0 600 200" className="w-full h-full">
                  {/* Grid Lines */}
                  <line x1="0" y1="50" x2="600" y2="50" stroke="#E2E8F0" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="0" y1="100" x2="600" y2="100" stroke="#E2E8F0" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="0" y1="150" x2="600" y2="150" stroke="#E2E8F0" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="150" y1="0" x2="150" y2="200" stroke="#E2E8F0" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="300" y1="0" x2="300" y2="200" stroke="#E2E8F0" strokeWidth="0.5" strokeDasharray="3 3" />
                  <line x1="450" y1="0" x2="450" y2="200" stroke="#E2E8F0" strokeWidth="0.5" strokeDasharray="3 3" />

                  {/* Waveforms based on Tab */}
                  {igorAnalysisTab === 'fft' && (
                    <>
                      {/* Spectral Bars */}
                      <path
                        d={`M 10 180 L 30 ${180 - amplitude * 8} L 50 180 L 80 180 L 100 ${180 - amplitude * 18} L 120 180 L 160 ${180 - amplitude * 26} L 200 180 L 250 ${180 - amplitude * 35} L 300 50 L 350 ${180 - amplitude * 30} L 400 180 L 450 ${180 - amplitude * 14} L 500 180 L 550 ${180 - amplitude * 6} L 590 180`}
                        fill="none"
                        stroke="#0056D2"
                        strokeWidth="2.5"
                      />
                      <path
                        d={`M 10 180 L 30 ${180 - amplitude * 8} L 50 180 L 80 180 L 100 ${180 - amplitude * 18} L 120 180 L 160 ${180 - amplitude * 26} L 200 180 L 250 ${180 - amplitude * 35} L 300 50 L 350 ${180 - amplitude * 30} L 400 180 L 450 ${180 - amplitude * 14} L 500 180 L 550 ${180 - amplitude * 6} L 590 180 Z`}
                        fill="url(#fftGradient)"
                        opacity="0.2"
                      />
                      <circle cx="300" cy="50" r="4" fill="#0056D2" className="animate-ping" />
                      <text x="300" y="38" fill="#0056D2" fontSize="10" fontFamily="monospace" textAnchor="middle">PEAK: 142.8 kHz</text>
                    </>
                  )}

                  {igorAnalysisTab === 'gaussian' && (
                    <>
                      {/* Gaussian Fit Curve */}
                      <path
                        d="M 20 180 Q 200 180 300 30 Q 400 180 580 180"
                        fill="none"
                        stroke="#16A34A"
                        strokeWidth="3"
                      />
                      <path
                        d="M 20 180 Q 200 180 300 30 Q 400 180 580 180 Z"
                        fill="#16A34A"
                        opacity="0.15"
                      />
                      <line x1="300" y1="30" x2="300" y2="180" stroke="#16A34A" strokeWidth="1" strokeDasharray="4 4" />
                      <text x="300" y="22" fill="#15803D" fontSize="10" fontFamily="monospace" textAnchor="middle">μ = 99.84% | σ = 0.014 | R² = 0.998</text>
                    </>
                  )}

                  {igorAnalysisTab === 'latency' && (
                    <>
                      {/* Multi-Line Latency Plot */}
                      <path d="M 10 150 L 100 140 L 200 145 L 300 40 L 400 135 L 500 140 L 590 145" fill="none" stroke="#7E22CE" strokeWidth="2.5" />
                      <path d="M 10 165 L 100 160 L 200 155 L 300 70 L 400 158 L 500 162 L 590 160" fill="none" stroke="#0056D2" strokeWidth="2" strokeDasharray="3 3" />
                      <text x="300" y="30" fill="#7E22CE" fontSize="10" fontFamily="monospace" textAnchor="middle">Sub-2ms DPI Latency Distribution</text>
                    </>
                  )}

                  <defs>
                    <linearGradient id="fftGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0056D2" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#0056D2" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Igor Pro Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 mt-3 pt-3 border-t border-gray-200 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <span className="text-slate-500">Amplitude Sensitivity:</span>
                  <input
                    type="range"
                    min={1}
                    max={8}
                    value={amplitude}
                    onChange={(e) => setAmplitude(Number(e.target.value))}
                    className="w-24 h-1.5 bg-gray-300 rounded appearance-none accent-[#0056D2] cursor-pointer"
                  />
                  <span className="text-[#0056D2] font-bold">{amplitude}x</span>
                </div>

                <button
                  onClick={() => setNoiseFilter(!noiseFilter)}
                  className={`px-3 py-1 rounded-lg border text-xs font-semibold transition-all ${
                    noiseFilter
                      ? 'bg-emerald-100 border-emerald-200 text-emerald-700 shadow-sm'
                      : 'bg-white border-gray-200 text-slate-500 hover:text-[#0A2540]'
                  }`}
                >
                  {noiseFilter ? '✓ Igor Noise Filter Active' : 'Enable Noise Filter'}
                </button>
              </div>
            </div>

            {/* Igor Pro Wave Command Console Log */}
            <div className="bg-[#F8FAFC] border border-gray-200 rounded-xl p-3.5 font-mono text-[11px] text-slate-600 shadow-inner">
              <div className="text-slate-500 mb-1">{'//'} Igor Pro Wave Command Line Output</div>
              <div className="text-[#0056D2]">
                &gt; DisplayWave( {selectedNode.id.toUpperCase()}_WAVE_01, mode=Fourier_FFT, res=1024 )
              </div>
              <div className="text-emerald-700">
                &gt; FitFunc: Levenberg-Marquardt Gaussian; ChiSq = 0.0014; SNR = 48.2 dB; Status = CONVERGED
              </div>
            </div>
          </div>

          {/* Node Summary & AI Verdict Panel (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-gray-200 rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div>
                <span className="text-[10px] font-mono text-[#0056D2] uppercase tracking-wider">{selectedNode.category}</span>
                <h3 className="text-lg font-bold text-[#0A2540] mt-0.5">{selectedNode.name}</h3>
              </div>
              <span className="text-xs font-mono font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded">
                {selectedNode.status}
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              {selectedNode.description}
            </p>

            {/* Performance Metric Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#F8FAFC] p-3 rounded-xl border border-gray-200">
                <span className="text-[10px] text-slate-500 font-mono block mb-0.5">Pipeline Throughput</span>
                <span className="text-sm font-bold font-mono text-[#0056D2]">{selectedNode.throughput}</span>
              </div>
              <div className="bg-[#F8FAFC] p-3 rounded-xl border border-gray-200">
                <span className="text-[10px] text-slate-500 font-mono block mb-0.5">Response Latency</span>
                <span className="text-sm font-bold font-mono text-emerald-600">{selectedNode.latency}</span>
              </div>
            </div>

            {/* Igor Mathematical Metrics */}
            <div className="space-y-2 border-t border-gray-200 pt-3">
              <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-1.5">
                Igor Pro Analytical Telemetry
              </span>
              {selectedNode.metrics.map((m, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs py-1.5 border-b border-gray-100 last:border-none">
                  <span className="text-slate-600">{m.label}</span>
                  <span className="font-mono font-bold text-[#0A2540]">{m.val}</span>
                </div>
              ))}
            </div>

            {/* AEGIS Decision Core AI Verdict */}
            <div className="bg-white border border-[#0056D2]/30 rounded-xl p-4 mt-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
                  AEGIS AI DECISION VERDICT
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-[#0A2540]">Optimal Telemetry Confirmed.</strong> Signal analysis via Igor Pro Fourier Transform confirms zero anomalous latency spikes across <span className="text-[#0056D2] font-bold">{selectedNode.name}</span>. Cross-border DPI pipelines operating within sub-second confidence thresholds.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
