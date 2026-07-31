'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type TooltipData = {
  x: number;
  y: number;
  title: string;
  description: string;
} | null;

export default function Architecture() {
  const [tooltip, setTooltip] = useState<TooltipData>(null);

  const handleMouseEnter = (e: React.MouseEvent<SVGGElement>, title: string, description: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parentRect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
    if (parentRect) {
      setTooltip({
        x: rect.left - parentRect.left + rect.width / 2,
        y: rect.top - parentRect.top,
        title,
        description,
      });
    }
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const boxes = [
    { id: 'knowledge', x: 50, y: 80, width: 240, height: 80, title: 'Knowledge Graph', desc: 'Connects unstructured data to derive deeper insights.', color: '#0A2540' },
    { id: 'ai-engine', x: 330, y: 80, width: 240, height: 80, title: 'AI Engine (LLMs/RAG)', desc: 'Processes natural language to augment intelligence.', color: '#0A2540' },
    { id: 'policy', x: 610, y: 80, width: 240, height: 80, title: 'Policy Simulation', desc: 'Simulates policy impacts prior to implementation.', color: '#0A2540' },
    { id: 'risk', x: 50, y: 180, width: 240, height: 80, title: 'Risk Prediction', desc: 'Identifies anomalies and potential threats.', color: '#0A2540' },
    { id: 'explainable', x: 330, y: 180, width: 240, height: 80, title: 'Explainable AI', desc: 'Provides transparent reasoning for decisions.', color: '#0A2540' },
    { id: 'compliance', x: 610, y: 180, width: 240, height: 80, title: 'Compliance Engine', desc: 'Ensures operations meet regulatory standards.', color: '#0A2540' },
  ];

  return (
    <section id="architecture" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-navy mb-4">System Architecture</h2>
          <p className="text-xl text-gray-text max-w-3xl mx-auto">
            Enterprise-grade infrastructure for trusted AI
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-2xl border border-gray-border shadow-sm p-4 bg-gray-bg/30"
        >
          <svg viewBox="0 0 900 500" width="100%" height="100%" className="block">
            {/* Background / Container */}
            <rect x="20" y="20" width="860" height="270" rx="16" fill="#F5F7FA" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="8 8" />
            <text x="450" y="50" textAnchor="middle" fontSize="18" fontWeight="600" fill="#64748B" className="font-sans">AEGIS AI Engine</text>

            {/* Top Layer Boxes */}
            {boxes.map((box) => (
              <g 
                key={box.id} 
                onMouseEnter={(e) => handleMouseEnter(e, box.title, box.desc)} 
                onMouseLeave={handleMouseLeave}
                className="cursor-pointer"
              >
                <rect x={box.x} y={box.y} width={box.width} height={box.height} rx="8" fill={box.color} className="transition-all duration-300 hover:fill-[#003D99]" />
                <text x={box.x + box.width / 2} y={box.y + box.height / 2 + 5} textAnchor="middle" fontSize="16" fontWeight="500" fill="#FFFFFF" className="font-sans">{box.title}</text>
              </g>
            ))}

            {/* Connection Arrows from Top to Middle */}
            <path d="M 450 290 L 450 330" stroke="#0056D2" strokeWidth="3" fill="none" markerEnd="url(#arrow)" />
            
            {/* Middle Layer */}
            <g onMouseEnter={(e) => handleMouseEnter(e, 'Secure API Gateway', 'Routes and secures all communication layers.')} onMouseLeave={handleMouseLeave} className="cursor-pointer">
              <rect x="50" y="330" width="800" height="50" rx="8" fill="#0056D2" className="transition-all duration-300 hover:fill-[#003D99]" />
              <text x="450" y="360" textAnchor="middle" fontSize="18" fontWeight="600" fill="#FFFFFF" className="font-sans">Secure API Gateway</text>
            </g>

            {/* Connection Arrows from Middle to Bottom */}
            <path d="M 170 380 L 170 410" stroke="#0056D2" strokeWidth="3" fill="none" markerEnd="url(#arrow)" />
            <path d="M 450 380 L 450 410" stroke="#0056D2" strokeWidth="3" fill="none" markerEnd="url(#arrow)" />
            <path d="M 730 380 L 730 410" stroke="#0056D2" strokeWidth="3" fill="none" markerEnd="url(#arrow)" />

            {/* Bottom Layer */}
            <g onMouseEnter={(e) => handleMouseEnter(e, 'Government Dashboard', 'Control center for analytics and monitoring.')} onMouseLeave={handleMouseLeave} className="cursor-pointer">
              <rect x="50" y="420" width="240" height="60" rx="8" fill="#F5F7FA" stroke="#64748B" strokeWidth="2" className="transition-all duration-300 hover:bg-[#E2E8F0]" />
              <text x="170" y="455" textAnchor="middle" fontSize="16" fontWeight="600" fill="#0A2540" className="font-sans">Government Dashboard</text>
            </g>
            
            <g onMouseEnter={(e) => handleMouseEnter(e, 'AEGIS Connect App', 'Client app for field operations and users.')} onMouseLeave={handleMouseLeave} className="cursor-pointer">
              <rect x="330" y="420" width="240" height="60" rx="8" fill="#F5F7FA" stroke="#64748B" strokeWidth="2" className="transition-all duration-300 hover:bg-[#E2E8F0]" />
              <text x="450" y="455" textAnchor="middle" fontSize="16" fontWeight="600" fill="#0A2540" className="font-sans">AEGIS Connect App</text>
            </g>

            <g onMouseEnter={(e) => handleMouseEnter(e, 'DPI Layer', 'Identity, Payments, Customs, Trade integrations.')} onMouseLeave={handleMouseLeave} className="cursor-pointer">
              <rect x="610" y="420" width="240" height="60" rx="8" fill="#F5F7FA" stroke="#64748B" strokeWidth="2" className="transition-all duration-300 hover:bg-[#E2E8F0]" />
              <text x="730" y="455" textAnchor="middle" fontSize="16" fontWeight="600" fill="#0A2540" className="font-sans">DPI Layer</text>
            </g>

            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#0056D2" />
              </marker>
            </defs>
          </svg>

          {/* Interactive Tooltip */}
          <AnimatePresence>
            {tooltip && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute bg-white p-4 rounded-xl shadow-md border border-gray-border pointer-events-none z-10 w-64"
                style={{
                  left: tooltip.x,
                  top: tooltip.y - 100, // offset above
                  transform: 'translateX(-50%)'
                }}
              >
                <h4 className="text-navy font-bold text-sm mb-1">{tooltip.title}</h4>
                <p className="text-gray-text text-xs leading-relaxed">{tooltip.description}</p>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b border-r border-gray-border transform rotate-45"></div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
