"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import FullScreenLiveMap from './FullScreenLiveMap';

type Tab = 'surveillance' | 'intelligence' | 'anomaly' | 'health';
type RiskFilter = 'All' | 'Flagged' | 'Cleared';

const vesselData = [
  { id: 1, name: 'MSC GÜLSÜN', imo: '9839430', flag: 'Panama', origin: 'Mundra', eta: '14:30', status: 'Cleared', risk: 12 },
  { id: 2, name: 'CMA CGM MARCO POLO', imo: '9454436', flag: 'Bahamas', origin: 'JNPT', eta: '16:45', status: 'Flagged', risk: 87 },
  { id: 3, name: 'EVER GIVEN', imo: '9811000', flag: 'Panama', origin: 'Chennai', eta: '18:00', status: 'Pending', risk: 45 },
  { id: 4, name: 'OOCL HONG KONG', imo: '9776171', flag: 'Hong Kong', origin: 'Kolkata', eta: '08:15 (+1d)', status: 'Cleared', risk: 5 },
];

const anomalyAlerts = [
  { id: 'AL-1092', type: 'Invoice Discrepancy', details: 'Value mismatch across borders (₹45L vs SGD 10k)', time: '2 mins ago', severity: 'high' },
  { id: 'AL-1093', type: 'Suspicious Routing', details: 'Unexpected port stop declared on manifest', time: '14 mins ago', severity: 'medium' },
  { id: 'AL-1094', type: 'DPI Auth Failure', details: 'Repeated failed Aadhaar-Singpass handshakes', time: '1 hr ago', severity: 'low' },
];

const GovernmentDashboard = () => {
  const [timeRange, setTimeRange] = useState('24H');
  const [activeTab, setActiveTab] = useState<Tab>('surveillance');
  const [vesselRiskFilter, setVesselRiskFilter] = useState<RiskFilter>('All');
  const [isLiveMapOpen, setIsLiveMapOpen] = useState(false);
  const [alerts, setAlerts] = useState(anomalyAlerts);
  const [tickerOffset, setTickerOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTickerOffset((prev) => (prev - 1) % 1000);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleAction = (id: string, action: 'investigate' | 'approve') => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  const filteredVessels = vesselData.filter(v => 
    vesselRiskFilter === 'All' ? true :
    vesselRiskFilter === 'Flagged' ? v.risk >= 50 :
    v.risk < 50
  );

  return (
    <>
    <section id="government" className="py-24 bg-[#F8FAFC] text-slate-700 font-sans relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-300/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-300/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Terminal Header */}
        <div className="mb-8 border border-blue-200 bg-white rounded-t-xl overflow-hidden shadow-lg">
          <div className="flex items-center justify-between px-6 py-4 border-b border-blue-200 bg-gradient-to-r from-blue-50 to-white">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <h2 className="text-xl font-mono text-[#0A2540] font-semibold tracking-wider">AEGIS COMMAND CENTER</h2>
            </div>
            <div className="flex space-x-2">
              {['24H', '7D', '30D', 'YTD', 'Custom'].map(t => (
                <button 
                  key={t}
                  onClick={() => setTimeRange(t)}
                  className={`px-3 py-1 text-xs font-mono rounded border transition-colors ${timeRange === t ? 'bg-blue-600 border-blue-600 text-white' : 'border-blue-200 text-slate-600 hover:border-blue-400 hover:text-slate-800'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          
          {/* Ticker */}
          <div className="bg-slate-50 py-2 overflow-hidden border-b border-blue-200 flex whitespace-nowrap">
            <motion.div 
              className="text-xs font-mono text-emerald-700 tracking-widest px-4 flex items-center space-x-8"
              animate={{ x: [0, -1000] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
              <span>AEGIS INTELLIGENCE HUB</span>
              <span>•</span>
              <span>INDIA - SINGAPORE CORRIDOR</span>
              <span>•</span>
              <span>LIVE LATENCY: 14ms</span>
              <span>•</span>
              <span>ACTIVE DPI BRIDGES: ONLINE</span>
              <span>•</span>
              <span>USD/INR: 83.24</span>
              <span>•</span>
              <span>SGD/INR: 61.80</span>
              <span>•</span>
              <span>SYSTEM NOMINAL</span>
            </motion.div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Sidebar Nav */}
          <div className="lg:col-span-1 space-y-2">
            {[
              { id: 'surveillance', label: 'Trade Surveillance', icon: '🚢' },
              { id: 'intelligence', label: 'Economic Intel', icon: '📊' },
              { id: 'anomaly', label: 'Anomaly Center', icon: '⚠️' },
              { id: 'health', label: 'DPI Health', icon: '⚡' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-all duration-300 flex items-center space-x-3 ${
                  activeTab === tab.id 
                    ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-blue-300'
                }`}
              >
                <span>{tab.icon}</span>
                <span className="font-medium text-sm tracking-wide">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3 bg-white border border-slate-200 rounded-xl p-6 min-h-[500px] shadow-sm">
            <AnimatePresence mode="wait">
              
              {activeTab === 'surveillance' && (
                <motion.div
                  key="surveillance"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-mono text-[#0A2540]">LIVE CORRIDOR TELEMETRY</h3>
                    <div className="flex space-x-2">
                      {['All', 'Flagged', 'Cleared'].map(f => (
                        <button 
                          key={f}
                          onClick={() => setVesselRiskFilter(f as RiskFilter)}
                          className={`text-xs px-3 py-1 rounded-full border ${vesselRiskFilter === f ? 'bg-blue-100 border-blue-600 text-blue-900' : 'border-slate-300 text-slate-600'}`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* SVG Map Mockup */}
                  <div 
                    onClick={() => setIsLiveMapOpen(true)}
                    className="h-48 w-full bg-[#F1F5F9] rounded-lg border border-blue-200 relative overflow-hidden flex items-center justify-center cursor-pointer group"
                  >
                    <div className="absolute inset-0 bg-[#0A2540]/40 opacity-0 group-hover:opacity-100 transition-opacity z-20 flex flex-col items-center justify-center text-white backdrop-blur-[1px]">
                      <Maximize2 className="w-8 h-8 mb-2" />
                      <span className="font-bold text-sm">EXPAND TO FULL SCREEN</span>
                    </div>
                    <svg className="absolute inset-0 w-full h-full opacity-50 transition-opacity group-hover:opacity-30" preserveAspectRatio="none">
                       <path d="M0,100 C150,200 300,0 500,100 C700,200 850,0 1000,100" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" />
                       <circle cx="100" cy="120" r="4" fill="#3b82f6" />
                       <circle cx="900" cy="80" r="4" fill="#3b82f6" />
                    </svg>
                    <div className="z-10 flex w-full justify-between px-16 pointer-events-none transition-opacity group-hover:opacity-30">
                       <div className="text-center font-mono text-xs text-slate-700">
                         <div className="w-3 h-3 bg-blue-500 rounded-full mx-auto mb-2 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                         MUNDRA / JNPT
                       </div>
                       <div className="text-center font-mono text-xs text-slate-700">
                         <div className="w-3 h-3 bg-blue-500 rounded-full mx-auto mb-2 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                         PASIR PANJANG
                       </div>
                    </div>
                  </div>

                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs font-mono text-blue-800/70 border-b border-blue-200">
                        <tr>
                          <th className="px-4 py-3">VESSEL / IMO</th>
                          <th className="px-4 py-3">ORIGIN</th>
                          <th className="px-4 py-3">ETA</th>
                          <th className="px-4 py-3">STATUS</th>
                          <th className="px-4 py-3">RISK SCORE</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredVessels.map(v => (
                          <tr key={v.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                            <td className="px-4 py-3">
                              <div className="font-medium text-[#0A2540]">{v.name}</div>
                              <div className="text-xs text-slate-500">{v.imo} • {v.flag}</div>
                            </td>
                            <td className="px-4 py-3 text-slate-700">{v.origin}</td>
                            <td className="px-4 py-3 text-slate-700 font-mono">{v.eta}</td>
                            <td className="px-4 py-3">
                              <span className={`text-xs px-2 py-1 rounded border ${
                                v.status === 'Cleared' ? 'bg-emerald-50 border-emerald-300 text-emerald-800' :
                                v.status === 'Flagged' ? 'bg-rose-50 border-rose-300 text-rose-800' :
                                'bg-amber-50 border-amber-300 text-amber-800'
                              }`}>{v.status}</span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center space-x-2">
                                <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full ${v.risk >= 50 ? 'bg-rose-500' : 'bg-emerald-500'}`} 
                                    style={{ width: `${v.risk}%` }} 
                                  />
                                </div>
                                <span className="text-xs font-mono">{v.risk}/100</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {activeTab === 'intelligence' && (
                <motion.div
                  key="intelligence"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="text-lg font-mono text-[#0A2540] mb-4">ECONOMIC INTELLIGENCE</h3>
                  
                  {/* Graph Mockup */}
                  <div className="h-56 w-full bg-[#F1F5F9] rounded-lg border border-blue-200 p-4 flex flex-col justify-end relative">
                     <svg className="w-full h-32" viewBox="0 0 100 40" preserveAspectRatio="none">
                       <path d="M0,40 L10,30 L20,35 L30,20 L40,25 L50,10 L60,15 L70,5 L80,10 L90,2 L100,8 L100,40 Z" fill="rgba(59,130,246,0.1)" />
                       <path d="M0,40 L10,30 L20,35 L30,20 L40,25 L50,10 L60,15 L70,5 L80,10 L90,2 L100,8" fill="none" stroke="#3b82f6" strokeWidth="1" />
                       
                       <path d="M0,40 L10,35 L20,38 L30,25 L40,28 L50,18 L60,22 L70,12 L80,15 L90,8 L100,12 L100,40 Z" fill="rgba(16,185,129,0.1)" />
                       <path d="M0,40 L10,35 L20,38 L30,25 L40,28 L50,18 L60,22 L70,12 L80,15 L90,8 L100,12" fill="none" stroke="#10b981" strokeWidth="1" />
                     </svg>
                     <div className="absolute top-4 left-4 flex space-x-4 text-xs font-mono text-slate-700">
                       <div className="flex items-center"><div className="w-2 h-2 bg-blue-500 mr-2" />Trade Volume</div>
                       <div className="flex items-center"><div className="w-2 h-2 bg-emerald-500 mr-2" />Tariffs Collected</div>
                     </div>
                  </div>

                  {/* Sectors */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { name: 'High-Tech', val: '+12.4%', color: 'text-emerald-600' },
                      { name: 'Textiles', val: '-2.1%', color: 'text-rose-600' },
                      { name: 'Pharma', val: '+8.7%', color: 'text-emerald-600' },
                      { name: 'Agri', val: '+1.2%', color: 'text-emerald-600' },
                    ].map(s => (
                      <div key={s.name} className="bg-blue-50 border border-blue-200 p-3 rounded-lg text-center hover:bg-blue-100 cursor-pointer transition-colors">
                        <div className="text-xs text-slate-600 mb-1">{s.name}</div>
                        <div className={`text-lg font-mono font-medium ${s.color}`}>{s.val}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'anomaly' && (
                <motion.div
                  key="anomaly"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <h3 className="text-lg font-mono text-[#0A2540] mb-4">AI ANOMALY & ANTI-FRAUD</h3>
                  {alerts.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 font-mono">
                      [ NO ACTIVE ALERTS ]
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <AnimatePresence>
                        {alerts.map(alert => (
                          <motion.div 
                            key={alert.id}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95, height: 0, marginBottom: 0 }}
                            className={`p-4 rounded-lg border ${alert.severity === 'high' ? 'bg-rose-50 border-rose-200' : alert.severity === 'medium' ? 'bg-amber-50 border-amber-200' : 'bg-blue-50 border-blue-200'}`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex items-center space-x-3">
                                <span className={`text-xs font-mono px-2 py-0.5 rounded border ${alert.severity === 'high' ? 'text-rose-800 border-rose-300 bg-rose-100' : 'text-amber-800 border-amber-300 bg-amber-100'}`}>
                                  {alert.id}
                                </span>
                                <h4 className="font-medium text-[#0A2540]">{alert.type}</h4>
                              </div>
                              <span className="text-xs text-slate-500">{alert.time}</span>
                            </div>
                            <p className="text-sm text-slate-600 mb-4">{alert.details}</p>
                            <div className="flex space-x-3">
                              <button 
                                onClick={() => handleAction(alert.id, 'investigate')}
                                className="px-4 py-1.5 text-xs font-medium rounded bg-blue-100 text-blue-800 border border-blue-300 hover:bg-blue-200 transition-colors"
                              >
                                Investigate
                              </button>
                              <button 
                                onClick={() => handleAction(alert.id, 'approve')}
                                className="px-4 py-1.5 text-xs font-medium rounded bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200 transition-colors"
                              >
                                Auto-Approve Override
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'health' && (
                <motion.div
                  key="health"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <h3 className="text-lg font-mono text-[#0A2540] mb-4">CROSS-BORDER DPI BRIDGES</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { name: 'UPI-PayNow Gateway', uptime: '99.99%', latency: '14ms', status: 'Optimal' },
                      { name: 'Aadhaar-Singpass Auth', uptime: '99.95%', latency: '42ms', status: 'Optimal' },
                      { name: 'TradeTrust Verifier', uptime: '100%', latency: '8ms', status: 'Optimal' },
                      { name: 'Customs Single Window', uptime: '99.8%', latency: '112ms', status: 'Degraded' },
                    ].map(sys => (
                      <div key={sys.name} className="p-4 rounded-lg bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-4">
                          <h4 className="text-sm font-medium text-[#0A2540]">{sys.name}</h4>
                          <div className={`w-2 h-2 rounded-full ${sys.status === 'Optimal' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-amber-500 shadow-[0_0_8px_#f59e0b]'}`} />
                        </div>
                        <div className="flex justify-between text-xs font-mono">
                          <div>
                            <div className="text-slate-500 mb-1">UPTIME</div>
                            <div className="text-slate-700">{sys.uptime}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-slate-500 mb-1">LATENCY</div>
                            <div className={sys.status === 'Optimal' ? 'text-emerald-600' : 'text-amber-600'}>{sys.latency}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>

      {/* Full Screen Live Map Overlay */}
      <FullScreenLiveMap 
        isOpen={isLiveMapOpen} 
        onClose={() => setIsLiveMapOpen(false)} 
        context="government" 
      />
    </>
  );
};

export default GovernmentDashboard;
