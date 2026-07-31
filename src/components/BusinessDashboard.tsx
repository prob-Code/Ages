'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, CreditCard, Ship, CheckCircle2, ArrowRight, ShieldCheck, Search, Bell, History, X, Map, Loader2, Maximize2 } from 'lucide-react';
import FullScreenLiveMap from './FullScreenLiveMap';

export default function BusinessDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [selectedShipment, setSelectedShipment] = useState<string | null>(null);
  const [cecaStatus, setCecaStatus] = useState<'idle' | 'applying' | 'applied'>('idle');
  const [isLiveMapOpen, setIsLiveMapOpen] = useState(false);

  const tabs = ['Overview', 'Active Shipments', 'AI Compliance', 'UPI Settlements'];

  const orders = [
    { id: 'ORD-9942', dest: 'Singapore', item: 'Medical Devices', value: '$45,000', status: 'Customs Cleared', color: 'text-emerald-600 bg-emerald-50 border-emerald-200', progress: '85%' },
    { id: 'ORD-8821', dest: 'Dubai, UAE', item: 'Textiles', value: '$12,500', status: 'In Transit', color: 'text-blue-600 bg-blue-50 border-blue-200', progress: '40%' },
    { id: 'ORD-7719', dest: 'Berlin, DE', item: 'Machinery Parts', value: '$89,000', status: 'Pending ZKP', color: 'text-amber-600 bg-amber-50 border-amber-200', progress: '15%' }
  ];

  return (
    <section id="business-dashboard" className="py-24 bg-[#F8FAFC] text-[#0A2540] relative overflow-hidden font-sans border-b border-gray-200 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0056D2]/10 text-[#0056D2] text-xs font-bold uppercase tracking-widest mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              Business & Merchant Command Center
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">Global Trade Hub</h2>
            <p className="text-sm text-slate-500 mt-1">
              Manage your cross-border export orders, track UPI/PayNow settlements, and monitor AI customs clearance.
            </p>
          </div>

          <div className="flex gap-3">
            <button className="bg-white border border-gray-200 shadow-sm px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 hover:bg-gray-50 transition-colors">
              <Search className="w-4 h-4 text-slate-400" />
              Search HS Codes
            </button>
            <button className="bg-[#0056D2] text-white shadow-md px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-[#0047b3] transition-colors">
              New Export Order
            </button>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="flex space-x-1 border-b border-gray-200 mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-[#0056D2] text-[#0056D2]'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Overview' ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Active Shipments & Customs (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg flex items-center gap-2">
                    <Ship className="w-5 h-5 text-[#0056D2]" /> Active Shipments
                  </h3>
                  <span className="text-xs font-bold text-[#0056D2] bg-[#E8F0FE] px-3 py-1 rounded-full">3 in Transit</span>
                </div>

                <div className="space-y-4">
                  {orders.map((order, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => setSelectedShipment(order.id)}
                      className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 rounded-xl border border-gray-100 hover:border-gray-300 transition-colors bg-white hover:bg-gray-50 cursor-pointer shadow-sm hover:shadow"
                    >
                      <div className="mb-3 sm:mb-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-xs font-bold text-slate-500">{order.id}</span>
                          <ArrowRight className="w-3 h-3 text-slate-400" />
                          <span className="font-bold text-sm">{order.dest}</span>
                        </div>
                        <div className="text-sm text-slate-600">{order.item} <span className="mx-2 text-slate-300">|</span> <span className="font-semibold text-slate-800">{order.value}</span></div>
                      </div>
                      <div className="flex flex-col items-end gap-2 w-full sm:w-auto">
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md border ${order.color} uppercase tracking-wider`}>
                          {order.status}
                        </span>
                        <div className="w-32 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-[#0056D2]" style={{ width: order.progress }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Assistant Banner */}
              <div className="bg-gradient-to-r from-[#0056D2] to-[#1A3A5C] rounded-2xl p-6 shadow-md text-white flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <h4 className="font-bold flex items-center gap-2 mb-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" /> AEGIS Compliance Assistant
                  </h4>
                  <p className="text-sm text-blue-100">
                    Your recent Singapore export matches the CECA Free Trade Agreement. The AI has automatically generated a Certificate of Origin to claim 0% duty.
                  </p>
                </div>
                <button 
                  onClick={() => {
                    if (cecaStatus !== 'idle') return;
                    setCecaStatus('applying');
                    setTimeout(() => setCecaStatus('applied'), 1500);
                  }}
                  className={`shrink-0 font-bold text-xs px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap flex items-center gap-2 shadow-sm ${
                    cecaStatus === 'applied' 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-white text-[#0056D2] hover:bg-blue-50'
                  }`}
                >
                  {cecaStatus === 'idle' && 'Apply CECA Certificate'}
                  {cecaStatus === 'applying' && (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Applying...</>
                  )}
                  {cecaStatus === 'applied' && (
                    <><CheckCircle2 className="w-4 h-4" /> Applied</>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Payments & Settlement (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm h-full">
                <h3 className="font-bold text-lg flex items-center gap-2 mb-6">
                  <CreditCard className="w-5 h-5 text-emerald-600" /> Financial Settlement
                </h3>
                
                <div className="bg-[#F8FAFC] border border-gray-100 p-4 rounded-xl mb-6">
                  <span className="text-xs text-slate-500 font-semibold block mb-1">Available Liquidity Balance</span>
                  <span className="text-3xl font-extrabold text-[#0A2540]">₹ 342,850.00</span>
                  <div className="flex items-center gap-2 mt-2 text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded w-fit">
                    <CheckCircle2 className="w-3 h-3" /> Instantly settled via UPI
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
                    Recent PayNow Inbounds <History className="w-3.5 h-3.5" />
                  </h4>
                  
                  {[
                    { from: 'SG Tech Buyer Pte Ltd', amount: 'S$ 14,200', settled: '₹ 877,560', time: '10 mins ago' },
                    { from: 'Orchard Traders', amount: 'S$ 3,450', settled: '₹ 213,210', time: '2 hours ago' },
                    { from: 'Marina Supplies', amount: 'S$ 890', settled: '₹ 55,002', time: 'Yesterday' }
                  ].map((txn, idx) => (
                    <div key={idx} className="flex justify-between items-center border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                      <div>
                        <span className="text-sm font-semibold text-[#0A2540] block">{txn.from}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{txn.time}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-emerald-600 block">+{txn.settled}</span>
                        <span className="text-[10px] text-slate-500 block">From {txn.amount}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="w-full mt-6 py-3 border-2 border-gray-200 text-slate-600 text-xs font-bold rounded-xl hover:bg-gray-50 transition-colors">
                  View Statement History
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 bg-white rounded-2xl border border-gray-200 shadow-sm"
          >
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Ship className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-700 mb-2">{activeTab}</h3>
            <p className="text-slate-500 text-sm max-w-md text-center">
              This module is currently under development. Please check back later for updates on the {activeTab} integration.
            </p>
          </motion.div>
        )}
      </div>

      {/* Side Drawer for Shipment Details */}
      <AnimatePresence>
        {selectedShipment && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedShipment(null)}
              className="fixed inset-0 bg-slate-900/40 z-40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col overflow-y-auto"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-[#F8FAFC] sticky top-0 z-10">
                <h3 className="font-bold text-xl flex items-center gap-2 text-[#0A2540]">
                  Shipment <span className="text-[#0056D2]">{selectedShipment}</span>
                </h3>
                <button 
                  onClick={() => setSelectedShipment(null)} 
                  className="p-2 hover:bg-gray-200 rounded-full transition-colors text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 space-y-8 flex-1">
                 {/* Map Mockup */}
                 <div>
                   <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-between">
                     Live Tracking
                   </h4>
                   <div 
                     onClick={() => setIsLiveMapOpen(true)}
                     className="w-full h-48 bg-blue-50/50 rounded-xl border border-blue-100 flex items-center justify-center relative overflow-hidden cursor-pointer group"
                   >
                     <Map className="w-12 h-12 text-blue-200 absolute opacity-50 transition-opacity group-hover:opacity-30" />
                     <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex flex-col items-center justify-center text-white backdrop-blur-[1px]">
                       <Maximize2 className="w-8 h-8 mb-2" />
                       <span className="font-bold text-sm">EXPAND TO FULL SCREEN</span>
                     </div>
                     <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 400 200">
                       <path d="M 50,100 C 150,150 250,50 350,100" stroke="#0056D2" strokeWidth="2" strokeDasharray="5,5" fill="none" className="animate-pulse" />
                       <circle cx="50" cy="100" r="5" fill="#0A2540" />
                       <text x="40" y="125" fontSize="10" fontWeight="bold" fill="#0A2540">Origin</text>
                       <circle cx="350" cy="100" r="6" fill="#16A34A" />
                       <circle cx="350" cy="100" r="12" fill="#16A34A" opacity="0.2" className="animate-ping" />
                       <text x="330" y="125" fontSize="10" fontWeight="bold" fill="#16A34A">Destination</text>
                       
                       {/* Moving ship indicator */}
                       <circle cx="200" cy="100" r="4" fill="#0056D2" />
                     </svg>
                   </div>
                 </div>
                 
                 {/* Status & Compliance */}
                 <div>
                   <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">AI Compliance Checks</h4>
                   <ul className="space-y-4">
                     <li className="flex items-start gap-3">
                       <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                       <div>
                         <p className="text-sm font-bold text-slate-800">CECA Certificate Validated</p>
                         <p className="text-xs text-slate-500 mt-0.5">Automated verification via Open Attestation.</p>
                       </div>
                     </li>
                     <li className="flex items-start gap-3">
                       <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                       <div>
                         <p className="text-sm font-bold text-slate-800">HS Code Matches 0% Duty</p>
                         <p className="text-xs text-slate-500 mt-0.5">Classification checked against Singapore Customs API.</p>
                       </div>
                     </li>
                     <li className="flex items-start gap-3">
                       <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                       <div>
                         <p className="text-sm font-bold text-slate-800">ZKP Verification Passed</p>
                         <p className="text-xs text-slate-500 mt-0.5">Zero-knowledge proof confirmed business legitimacy.</p>
                       </div>
                     </li>
                   </ul>
                 </div>

                 {/* Timeline */}
                 <div>
                   <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Tracking Timeline</h4>
                   <div className="relative border-l-2 border-gray-100 ml-3 space-y-6 pb-4">
                     <div className="relative pl-6">
                       <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white ring-4 ring-emerald-50" />
                       <p className="text-sm font-bold text-slate-800">Customs Cleared</p>
                       <p className="text-xs text-slate-500">Today, 10:45 AM</p>
                     </div>
                     <div className="relative pl-6">
                       <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 border-2 border-white" />
                       <p className="text-sm font-bold text-slate-800">In Transit</p>
                       <p className="text-xs text-slate-500">Yesterday, 02:30 PM</p>
                     </div>
                     <div className="relative pl-6">
                       <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-gray-300 border-2 border-white" />
                       <p className="text-sm font-bold text-slate-500">Dispatched from Warehouse</p>
                       <p className="text-xs text-slate-500">Oct 24, 08:00 AM</p>
                     </div>
                     <div className="relative pl-6">
                       <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-gray-300 border-2 border-white" />
                       <p className="text-sm font-bold text-slate-500">Order Confirmed</p>
                       <p className="text-xs text-slate-500">Oct 23, 11:20 AM</p>
                     </div>
                   </div>
                 </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Full Screen Live Map Overlay */}
      <FullScreenLiveMap 
        isOpen={isLiveMapOpen} 
        onClose={() => setIsLiveMapOpen(false)} 
        context="business" 
      />
    </section>
  );
}

