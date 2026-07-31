'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, Bell, Ship, Plane, CheckCircle2, AlertTriangle, Info, ArrowLeft, TrendingUp, Shield, Clock, Activity, BarChart3, Cpu, Users } from 'lucide-react';
import { ComposableMap, Geographies, Geography, Marker, Line } from 'react-simple-maps';
import { useEffect, useState, useMemo } from 'react';
import { createPortal } from 'react-dom';

interface FullScreenLiveMapProps {
  isOpen: boolean;
  onClose: () => void;
  context?: 'government' | 'business';
}

/* ── KPI Sparkline SVG ── */
function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data
    .map((v, i) => `${(i / (data.length - 1)) * 60},${28 - ((v - min) / range) * 24}`)
    .join(' ');
  return (
    <svg width="60" height="28" viewBox="0 0 60 28" className="shrink-0">
      <polyline fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" points={points} />
    </svg>
  );
}

/* ── Shipment data ── */
const shipments = [
  { id: 'TX-SG-9582', product: 'Semiconductor Mod', status: 'Cleared', statusColor: 'bg-emerald-100 text-emerald-700' },
  { id: 'TX-SG-9583', product: 'Polysilicon Wafers', status: 'Inspection', statusColor: 'bg-amber-100 text-amber-700' },
  { id: 'TX-SG-9584', product: 'API Ledger Core', status: 'Settled', statusColor: 'bg-blue-100 text-blue-700' },
  { id: 'TX-SG-9585', product: 'Textile Fibers', status: 'Cleared', statusColor: 'bg-emerald-100 text-emerald-700' },
  { id: 'TX-SG-9586', product: 'Pharma Reagents', status: 'In Transit', statusColor: 'bg-purple-100 text-purple-700' },
];

export default function FullScreenLiveMap({ isOpen, onClose, context = 'business' }: FullScreenLiveMapProps) {
  const [selectedShipment, setSelectedShipment] = useState(0);
  const [activeChart, setActiveChart] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  const [kpis, setKpis] = useState({
    countries: 12,
    vendors: 2847,
    crossBorderTx: 14200,
    tradeVolume: 2.3,
    clearanceTime: 4.2,
    compliance: 96.8,
    riskAlerts: 7,
    aiRecs: 142,
  });

  // Simulate subtle live data fluctuations
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setKpis(prev => ({
        ...prev,
        vendors: prev.vendors + Math.floor(Math.random() * 3),
        crossBorderTx: prev.crossBorderTx + Math.floor(Math.random() * 10),
        clearanceTime: +(4.0 + Math.random() * 0.5).toFixed(1),
        compliance: +(96.5 + Math.random() * 0.5).toFixed(1),
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, [isOpen]);

  const kpiCards = useMemo(() => [
    { label: 'Countries Connected', value: kpis.countries.toString(), sub: 'Corridor Live', subColor: 'text-emerald-600', sparkData: [4, 6, 7, 8, 9, 10, 11, 12], sparkColor: '#0056D2' },
    { label: 'Verified Vendors', value: kpis.vendors.toLocaleString(), sub: '+14% MoM', subColor: 'text-emerald-600', sparkData: [1800, 2000, 2200, 2400, 2500, 2700, 2847, 2900], sparkColor: '#0056D2' },
    { label: 'Cross-Border Tx', value: (kpis.crossBorderTx / 1000).toFixed(1) + 'K', sub: '+32% MoM', subColor: 'text-emerald-600', sparkData: [8000, 9200, 10500, 11200, 12800, 13500, 14200, 14800], sparkColor: '#16A34A' },
    { label: 'Trade Volume', value: '$' + kpis.tradeVolume.toFixed(1) + 'B', sub: '+8.4% YTD', subColor: 'text-emerald-600', sparkData: [1.2, 1.5, 1.7, 1.9, 2.0, 2.1, 2.2, 2.3], sparkColor: '#16A34A' },
    { label: 'Clearance Time', value: kpis.clearanceTime + 'hrs', sub: '±23% Efficient', subColor: 'text-emerald-600', sparkData: [8, 7, 6.5, 5.5, 5, 4.8, 4.5, 4.2], sparkColor: '#0056D2' },
    { label: 'Compliance Score', value: kpis.compliance + '%', sub: 'Optimal', subColor: 'text-emerald-600', sparkData: [90, 92, 93, 94, 95, 95.5, 96, 96.8], sparkColor: '#16A34A' },
    { label: 'AI Risk Alerts', value: kpis.riskAlerts.toString(), sub: 'Urgent Review', subColor: 'text-amber-600', sparkData: [15, 12, 10, 9, 8, 8, 7, 7], sparkColor: '#F59E0B' },
    { label: 'AI Recs Executed', value: kpis.aiRecs.toString(), sub: 'Automated', subColor: 'text-emerald-600', sparkData: [60, 78, 90, 100, 115, 125, 135, 142], sparkColor: '#0056D2' },
  ], [kpis]);

  const content = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[9999] bg-[#F5F7FA] flex flex-col overflow-auto"
        >
          {/* ─── TOP NAV BAR ─── */}
          <div className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 relative z-50 shadow-sm">
            {/* Left: Search */}
            <div className="flex items-center gap-3 flex-1 max-w-md">
              <button onClick={onClose} className="text-slate-400 hover:text-slate-700 transition-colors cursor-pointer p-1 rounded-md hover:bg-slate-100">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 flex-1">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search secure knowledge graph, transactions, nodes..."
                  className="bg-transparent text-sm text-slate-700 placeholder-slate-400 outline-none flex-1"
                />
              </div>
            </div>
            {/* Center: Corridor Indicator */}
            <div className="flex items-center gap-2">
              <span className="text-lg">🇮🇳</span>
              <span className="text-lg">🇸🇬</span>
              <span className="text-sm font-semibold text-[#0A2540]">IN-SG DPI Corridor</span>
            </div>
            {/* Right: Notifications + User */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <Bell className="w-5 h-5 text-slate-500 cursor-pointer hover:text-slate-700" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#0A2540] flex items-center justify-center text-white text-xs font-bold">AG</div>
                <span className="text-xs text-slate-500 font-mono">ID: SG-95821</span>
              </div>
            </div>
          </div>

          {/* ─── MAIN CONTENT ─── */}
          <div className="flex-1 px-6 py-5 space-y-5 overflow-y-auto">

            {/* Title Row */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-bold text-[#0A2540]">Corridor Intelligence Console</h1>
                <p className="text-sm text-slate-500 mt-1">Real-time monitoring and AI decision engine for bilateral sovereign digital trade.</p>
              </div>
              <div className="flex items-center gap-2 bg-white border border-emerald-200 rounded-full px-4 py-2 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium text-slate-700">All Systems Operating Nominally</span>
              </div>
            </div>

            {/* ─── KPI CARDS ROW ─── */}
            <div className="grid grid-cols-4 lg:grid-cols-8 gap-3">
              {kpiCards.map((kpi, i) => (
                <motion.div
                  key={kpi.label}
                  onClick={() => setActiveChart(i)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer hover:border-[#0056D2]/30 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-[#0056D2]/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-[11px] text-slate-500 font-medium leading-tight">{kpi.label}</p>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-0.5" />
                  </div>
                  <div className="flex items-end justify-between relative z-10">
                    <p className="text-xl font-bold text-[#0A2540] font-mono">{kpi.value}</p>
                    <Sparkline data={kpi.sparkData} color={kpi.sparkColor} />
                  </div>
                  <p className={`text-[11px] font-medium mt-1 ${kpi.subColor}`}>{kpi.sub}</p>
                </motion.div>
              ))}
            </div>

            {/* ─── MAP + SELECTED SHIPMENT ROW ─── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Map Area */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-5 pt-4 pb-2 border-b border-slate-100">
                  <h3 className="text-sm font-bold text-[#0A2540]">Live Bilateral Route Tracking Map</h3>
                </div>
                <div className="relative h-[420px] bg-[#f8fafd]">
                  <ComposableMap
                    projection="geoMercator"
                    projectionConfig={{ scale: 420, center: [88, 14] }}
                    className="w-full h-full"
                  >
                    <Geographies geography="/features.json">
                      {({ geographies }) =>
                        geographies.map((geo) => (
                          <Geography
                            key={geo.rsmKey}
                            geography={geo}
                            fill="#E8EEF4"
                            stroke="#CBD5E1"
                            strokeWidth={0.5}
                            style={{
                              default: { outline: 'none' },
                              hover: { outline: 'none', fill: '#D5DFE9' },
                              pressed: { outline: 'none' },
                            }}
                          />
                        ))
                      }
                    </Geographies>

                    {/* Route: Mumbai to Singapore */}
                    <Line
                      from={[72.8777, 19.0760]}
                      to={[103.8198, 1.3521]}
                      stroke="#0056D2"
                      strokeWidth={2}
                      strokeDasharray="6 4"
                      opacity={0.5}
                      id="route-mum-sg"
                    />
                    {/* Route: Chennai to Singapore */}
                    <Line
                      from={[80.2707, 13.0827]}
                      to={[103.8198, 1.3521]}
                      stroke="#0056D2"
                      strokeWidth={2}
                      strokeDasharray="6 4"
                      opacity={0.5}
                      id="route-chen-sg"
                    />

                    {/* Animated vessel on Mumbai route */}
                    <Marker coordinates={[72.8777, 19.0760]}>
                      <g>
                        <circle r="3" fill="#0056D2" />
                        <circle r="8" fill="#0056D2" opacity="0.2" className="animate-ping" />
                        <animateMotion dur="16s" repeatCount="indefinite">
                          <mpath href="#route-mum-sg" />
                        </animateMotion>
                      </g>
                    </Marker>
                    {/* Animated vessel on Chennai route */}
                    <Marker coordinates={[80.2707, 13.0827]}>
                      <g>
                        <circle r="3" fill="#16A34A" />
                        <circle r="8" fill="#16A34A" opacity="0.2" className="animate-ping" />
                        <animateMotion dur="14s" repeatCount="indefinite" begin="3s">
                          <mpath href="#route-chen-sg" />
                        </animateMotion>
                      </g>
                    </Marker>

                    {/* Port: Mumbai */}
                    <Marker coordinates={[72.8777, 19.0760]}>
                      <g>
                        <circle r="5" fill="white" stroke="#0056D2" strokeWidth={2} />
                        <text x="10" y="4" fill="#0A2540" fontSize="9" fontWeight="600">Port of Mumbai</text>
                      </g>
                    </Marker>
                    {/* Port Label: Mumbai city */}
                    <Marker coordinates={[72.5, 18.5]}>
                      <text fill="#64748B" fontSize="8" fontStyle="italic">Mumbai</text>
                    </Marker>
                    {/* Port: Chennai */}
                    <Marker coordinates={[80.2707, 13.0827]}>
                      <g>
                        <circle r="5" fill="white" stroke="#0056D2" strokeWidth={2} />
                        <text x="10" y="4" fill="#0A2540" fontSize="9" fontWeight="600">Port of Chennai</text>
                      </g>
                    </Marker>
                    {/* Port: Checkpoint */}
                    <Marker coordinates={[92.5, 7.0]}>
                      <g>
                        <circle r="4" fill="#16A34A" stroke="white" strokeWidth={1.5} />
                        <text x="8" y="4" fill="#64748B" fontSize="8" fontStyle="italic">Customs Checkpoint</text>
                      </g>
                    </Marker>
                    {/* Port: Singapore */}
                    <Marker coordinates={[103.8198, 1.3521]}>
                      <g>
                        <circle r="5" fill="white" stroke="#0056D2" strokeWidth={2} />
                        <text x="10" y="4" fill="#0A2540" fontSize="9" fontWeight="600">Singapore Port</text>
                      </g>
                    </Marker>
                    {/* Country Labels */}
                    <Marker coordinates={[78, 22]}>
                      <text fill="#0A2540" fontSize="14" fontWeight="bold" opacity="0.15">INDIA</text>
                    </Marker>
                    <Marker coordinates={[103, 4]}>
                      <text fill="#0A2540" fontSize="11" fontWeight="bold" opacity="0.15">SINGAPORE</text>
                    </Marker>
                    {/* Singapore Strait label */}
                    <Marker coordinates={[103.8, -0.5]}>
                      <g>
                        <circle r="4" fill="#0056D2" stroke="white" strokeWidth={1.5} />
                        <text x="10" y="4" fill="#64748B" fontSize="8">Singapore Strait</text>
                      </g>
                    </Marker>
                  </ComposableMap>

                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-lg px-4 py-3 shadow-sm">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Legend</p>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <Ship className="w-3.5 h-3.5 text-[#0056D2]" />
                        <span className="text-[11px] text-slate-600">Sea Carrier (Tata Mod)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Plane className="w-3.5 h-3.5 text-[#8B5CF6]" />
                        <span className="text-[11px] text-slate-600">Air Freight (Pharma Express)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-emerald-500 border-2 border-white shadow-sm" />
                        <span className="text-[11px] text-slate-600">Customs Checkpoint Clear</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Selected Shipment Panel */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-sm font-bold text-[#0A2540]">SELECTED SHIPMENT</h3>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">LOW RISK</span>
                </div>
                <div className="space-y-5">
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Vendor</p>
                    <p className="text-sm font-bold text-[#0A2540] mt-0.5">Tata Electronics Ltd.</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Buyer</p>
                    <p className="text-sm font-bold text-[#0A2540] mt-0.5">SG Tech Solutions Pte.</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Product</p>
                    <p className="text-sm font-bold text-[#0A2540] mt-0.5">Semiconductor Modules (A2)</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Payment Corridor Status</p>
                    <p className="text-sm font-semibold text-emerald-600 mt-0.5">Settled via UPI ↔ PayNow</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div>
                      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Customs</p>
                      <p className="text-sm font-bold text-[#0A2540] mt-0.5">CLEARED</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Risk Score</p>
                      <p className="text-sm font-bold text-emerald-600 mt-0.5">0.12 <span className="text-slate-400">(A+)</span></p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">AI Compliance Checks</p>
                    <div className="space-y-1.5">
                      {['CECA Tariff Applied', 'HS Code Verified', 'Sanctions Screen Clear', 'AML/CFT Passed'].map(check => (
                        <div key={check} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-xs text-slate-600">{check}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ─── BOTTOM ROW: AI RECS + ACTIVE SHIPMENTS ─── */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pb-6">
              {/* Recent AI Recommendations */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <h3 className="text-sm font-bold text-[#0A2540] mb-4">Recent AI Recommendations</h3>
                <div className="space-y-4">
                  <div className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-full bg-emerald-50 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-700">Route Optimization:</span> Reroute Sea-carrier TC-95 to Chennai Port due to low weather disruption risk.
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
                      <Info className="w-3.5 h-3.5 text-blue-600" />
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-700">Auto-Verify:</span> Approved credential validation for Singapore Import license of Sembcorp Pte.
                    </p>
                  </div>
                  <div className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-full bg-amber-50 flex items-center justify-center shrink-0 mt-0.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-700">Anomaly Alert:</span> Unusual invoice variance detected on TX-SG-9583 — recommend manual review.
                    </p>
                  </div>
                </div>
              </div>

              {/* Active Corridor Shipments */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <h3 className="text-sm font-bold text-[#0A2540] mb-4">Active Corridor Shipments</h3>
                <div className="space-y-0">
                  {shipments.map((s, i) => (
                    <div
                      key={s.id}
                      onClick={() => setSelectedShipment(i)}
                      className={`flex items-center justify-between py-3 border-b border-slate-100 last:border-b-0 cursor-pointer hover:bg-slate-50 px-2 rounded-md transition-colors ${selectedShipment === i ? 'bg-blue-50/50' : ''}`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-mono font-bold text-[#0A2540]">{s.id}</span>
                        <span className="text-sm text-slate-500">{s.product}</span>
                      </div>
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${s.statusColor}`}>
                        {s.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ─── DETAILED CHART MODAL ─── */}
            <AnimatePresence>
              {activeChart !== null && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[10000] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6"
                  onClick={() => setActiveChart(null)}
                >
                  <motion.div 
                    initial={{ scale: 0.95, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.95, y: 20 }}
                    className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-8 border border-slate-200"
                    onClick={e => e.stopPropagation()}
                  >
                    <div className="flex items-start justify-between mb-8">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#0056D2] animate-pulse" />
                          <span className="text-[10px] font-bold text-[#0056D2] uppercase tracking-wider">LIVE TELEMETRY ANALYSIS</span>
                        </div>
                        <h2 className="text-3xl font-extrabold text-[#0A2540]">{kpiCards[activeChart].label}</h2>
                        <p className="text-slate-500 mt-1">Detailed historical view and AI projection for the IN-SG corridor.</p>
                      </div>
                      <button onClick={() => setActiveChart(null)} className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors rounded-full">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    
                    {/* Big Bar Chart visualization */}
                    <div className="h-72 w-full border border-slate-200 rounded-xl bg-slate-50/50 flex items-end p-4 gap-3 relative shadow-inner overflow-hidden">
                       {/* Background grid lines */}
                       <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
                         {[1,2,3,4,5].map(line => (
                           <div key={line} className="w-full border-t border-slate-200 border-dashed" />
                         ))}
                       </div>

                       {kpiCards[activeChart].sparkData.map((val, idx) => {
                         const max = Math.max(...kpiCards[activeChart].sparkData);
                         const min = Math.min(...kpiCards[activeChart].sparkData);
                         const height = max === min ? 50 : ((val - min) / (max - min)) * 100;
                         return (
                           <div key={idx} className="flex-1 flex flex-col justify-end group h-full relative z-10">
                             <div 
                               className="w-full rounded-t-md transition-all duration-500 relative group-hover:opacity-80 group-hover:shadow-lg shadow-sm" 
                               style={{ 
                                 height: `${Math.max(15, height)}%`, 
                                 backgroundColor: kpiCards[activeChart].sparkColor,
                                 backgroundImage: `linear-gradient(to top, ${kpiCards[activeChart].sparkColor}, ${kpiCards[activeChart].sparkColor}dd)`
                               }}
                             >
                               <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#0A2540] text-white text-[11px] font-mono px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 whitespace-nowrap z-20 transition-all shadow-xl font-bold">
                                 {val}
                               </div>
                             </div>
                             {/* X-axis label */}
                             <div className="text-[9px] text-slate-400 font-bold text-center mt-2 uppercase">
                               T - {kpiCards[activeChart].sparkData.length - 1 - idx}h
                             </div>
                           </div>
                         )
                       })}
                    </div>
                    
                    <div className="grid grid-cols-3 gap-5 mt-8">
                       <div className="p-5 bg-[#F8FAFC] rounded-xl border border-slate-200">
                         <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Current Value</p>
                         <p className="text-3xl font-extrabold text-[#0A2540] font-mono">{kpiCards[activeChart].value}</p>
                       </div>
                       <div className="p-5 bg-[#F8FAFC] rounded-xl border border-slate-200">
                         <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Trend Analysis</p>
                         <p className={`text-2xl font-extrabold ${kpiCards[activeChart].subColor}`}>{kpiCards[activeChart].sub}</p>
                       </div>
                       <div className="p-5 bg-[#F8FAFC] rounded-xl border border-slate-200">
                         <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-1">Data Source</p>
                         <p className="text-lg font-bold text-[#0A2540] flex items-center gap-2">
                            <Shield className="w-5 h-5 text-[#0056D2]" />
                            Immutable Ledger
                         </p>
                       </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (!mounted) return null;
  return createPortal(content, document.body);
}
