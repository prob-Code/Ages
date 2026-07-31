'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const tooltips: Record<string, { title: string; desc: string }> = {
  identity: { title: 'Identity', desc: 'AEGIS verifies credentials in real-time via Singpass/Aadhaar APIs without storing PII.' },
  payments: { title: 'Payments', desc: 'AEGIS tracks transaction risk scoring and multi-currency flows via UPI/PayNow APIs.' },
  customs: { title: 'Customs', desc: 'AEGIS analyzes cargo manifests and duties directly from Icegate/TradeNet APIs.' },
  immigration: { title: 'Immigration', desc: 'AEGIS connects to border checkpoints via secure APIs for traveler risk profiling.' },
  trade: { title: 'Trade', desc: 'AEGIS evaluates trade compliance and FTA tariffs via international trade databases.' },
  healthcare: { title: 'Healthcare', desc: 'AEGIS verifies digital health certificates and phytosanitary records via secure health data networks.' },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function Ecosystem() {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  return (
    <section id="ecosystem" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-[#0A2540] mb-4"
          >
            The AEGIS Ecosystem
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-[#64748B] max-w-4xl mx-auto"
          >
            AEGIS is an AI Decision Intelligence Platform built on top of existing Digital Public Infrastructure (DPI). Instead of replacing existing systems, it connects them through standardized APIs and a multi-agent AI system to analyze trusted data sources.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 flex justify-center relative"
        >
          <svg width="100%" height="auto" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-md" style={{ maxWidth: '800px' }}>
            {/* Top AEGIS Box */}
            <rect x="250" y="20" width="300" height="80" rx="16" fill="#F8FAFC" stroke="#0056D2" strokeWidth="2" />
            <text x="400" y="58" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="bold" fill="#0A2540" textAnchor="middle">AEGIS OS</text>
            <text x="400" y="80" fontFamily="Inter, sans-serif" fontSize="14" fill="#64748B" textAnchor="middle">AI Decision Intelligence</text>
            
            {/* Connecting lines from Top to Branches */}
            <path d="M400 100 V 140" stroke="#0056D2" strokeWidth="3" />
            <path d="M200 140 H 600" stroke="#0056D2" strokeWidth="3" />
            <path d="M200 140 V 160" stroke="#0056D2" strokeWidth="3" />
            <path d="M600 140 V 160" stroke="#0056D2" strokeWidth="3" />

            {/* Branches */}
            <rect x="50" y="160" width="300" height="80" rx="12" fill="white" stroke="#0056D2" strokeWidth="2" />
            <text x="200" y="205" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="600" fill="#0A2540" textAnchor="middle">Government Governance</text>
            
            <rect x="450" y="160" width="300" height="80" rx="12" fill="white" stroke="#16A34A" strokeWidth="2" />
            <text x="600" y="195" fontFamily="Inter, sans-serif" fontSize="18" fontWeight="600" fill="#0A2540" textAnchor="middle">AEGIS Connect</text>
            <text x="600" y="220" fontFamily="Inter, sans-serif" fontSize="14" fill="#64748B" textAnchor="middle">Businesses & Citizens</text>

            {/* Connecting lines to bottom layer */}
            <path d="M400 240 V 300" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="5 5" />
            <path d="M90 300 H 690" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="5 5" />
            <path d="M90 300 V 320" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="5 5" />
            <path d="M210 300 V 320" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="5 5" />
            <path d="M330 300 V 320" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="5 5" />
            <path d="M450 300 V 320" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="5 5" />
            <path d="M570 300 V 320" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="5 5" />
            <path d="M690 300 V 320" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="5 5" />

            {/* Bottom Layer: DPI Icons */}
            <g className="cursor-pointer group" onClick={() => setSelectedNode('identity')}>
              <rect x="40" y="320" width="100" height="60" rx="8" fill="#F5F7FA" stroke="#E2E8F0" strokeWidth="1" className="group-hover:stroke-[#0056D2] group-hover:fill-blue-50 transition-colors" />
              <text x="90" y="355" fontFamily="Inter, sans-serif" fontSize="14" fill="#0A2540" textAnchor="middle">Identity</text>
            </g>

            <g className="cursor-pointer group" onClick={() => setSelectedNode('payments')}>
              <rect x="160" y="320" width="100" height="60" rx="8" fill="#F5F7FA" stroke="#E2E8F0" strokeWidth="1" className="group-hover:stroke-[#0056D2] group-hover:fill-blue-50 transition-colors" />
              <text x="210" y="355" fontFamily="Inter, sans-serif" fontSize="14" fill="#0A2540" textAnchor="middle">Payments</text>
            </g>

            <g className="cursor-pointer group" onClick={() => setSelectedNode('customs')}>
              <rect x="280" y="320" width="100" height="60" rx="8" fill="#F5F7FA" stroke="#E2E8F0" strokeWidth="1" className="group-hover:stroke-[#0056D2] group-hover:fill-blue-50 transition-colors" />
              <text x="330" y="355" fontFamily="Inter, sans-serif" fontSize="14" fill="#0A2540" textAnchor="middle">Customs</text>
            </g>

            <g className="cursor-pointer group" onClick={() => setSelectedNode('immigration')}>
              <rect x="400" y="320" width="100" height="60" rx="8" fill="#F5F7FA" stroke="#E2E8F0" strokeWidth="1" className="group-hover:stroke-[#0056D2] group-hover:fill-blue-50 transition-colors" />
              <text x="450" y="355" fontFamily="Inter, sans-serif" fontSize="14" fill="#0A2540" textAnchor="middle">Immigration</text>
            </g>

            <g className="cursor-pointer group" onClick={() => setSelectedNode('trade')}>
              <rect x="520" y="320" width="100" height="60" rx="8" fill="#F5F7FA" stroke="#E2E8F0" strokeWidth="1" className="group-hover:stroke-[#0056D2] group-hover:fill-blue-50 transition-colors" />
              <text x="570" y="355" fontFamily="Inter, sans-serif" fontSize="14" fill="#0A2540" textAnchor="middle">Trade</text>
            </g>

            <g className="cursor-pointer group" onClick={() => setSelectedNode('healthcare')}>
              <rect x="640" y="320" width="100" height="60" rx="8" fill="#F5F7FA" stroke="#E2E8F0" strokeWidth="1" className="group-hover:stroke-[#0056D2] group-hover:fill-blue-50 transition-colors" />
              <text x="690" y="355" fontFamily="Inter, sans-serif" fontSize="14" fill="#0A2540" textAnchor="middle">Healthcare</text>
            </g>
          </svg>

          <AnimatePresence>
            {selectedNode && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute bottom-0 translate-y-[calc(100%+16px)] left-1/2 -translate-x-1/2 w-80 sm:w-96 bg-white border border-[#E2E8F0] shadow-md rounded-xl p-4 z-20"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-[#0A2540]">{tooltips[selectedNode].title} Integration</h4>
                  <button 
                    onClick={() => setSelectedNode(null)} 
                    className="text-[#64748B] hover:text-[#0A2540] p-1 rounded-full hover:bg-slate-100 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-[#64748B]">
                  {tooltips[selectedNode].desc}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Card 1 */}
          <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-8 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-[#0056D2]/10 flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-[#0056D2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#0A2540] mb-3">For Governments</h3>
            <p className="text-[#64748B]">Real-time policy recommendations, compliance verification, risk assessment, and explainable decision support.</p>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-8 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-[#16A34A]/10 flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-[#16A34A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#0A2540] mb-3">For Businesses</h3>
            <p className="text-[#64748B]">Access trusted digital identity and secure digital services powered by connected customs, trade, and logistics data.</p>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-8 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-[#0A2540]/10 flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-[#0A2540]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#0A2540] mb-3">For Citizens</h3>
            <p className="text-[#64748B]">Experience seamless cross-border transactions using interoperable national payment systems such as UPI-PayNow.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
