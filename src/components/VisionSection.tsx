'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ComposableMap, Geographies, Geography, Marker, Line } from 'react-simple-maps';
import { ChevronDown, ChevronUp } from 'lucide-react';

const geoUrl = '/features.json';

const phases = [
  {
    id: 'phase1',
    title: 'Phase 1: India–Singapore',
    status: 'Active',
    description: 'Digital identity federation, UPI-PayNow settlement, customs single window integration',
  },
  {
    id: 'phase2',
    title: 'Phase 2: ASEAN & Gulf',
    status: 'Planned',
    description: 'Expanding to UAE, Indonesia, Thailand with trade corridor standardization',
  },
  {
    id: 'phase3',
    title: 'Phase 3: Global Scale',
    status: 'Roadmap',
    description: 'UK, EU, Africa — enabling worldwide DPI interoperability',
  },
];

export default function VisionSection() {
  const [expandedId, setExpandedId] = useState<string>('phase1');

  return (
    <section id="vision" className="py-24 bg-white relative overflow-hidden section-white">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-xs font-semibold text-royal uppercase tracking-wider mb-3">FUTURE VISION</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6 font-ibm-plex-sans">
            Expanding the India–Singapore Digital Corridor
          </h2>
          <p className="text-lg text-gray-text">
            Starting with the India–Singapore corridor, AEGIS is designed to scale globally through its modular architecture
          </p>
        </div>

        <div className="bg-gray-bg rounded-2xl border border-gray-border p-4 md:p-8 shadow-sm">
          {/* Map Container */}
          <div className="w-full h-[300px] md:h-[450px] relative overflow-hidden rounded-xl bg-[#F8FAFC]">
            <ComposableMap
              projection="geoMercator"
              projectionConfig={{ scale: 140, center: [75, 15] }}
              style={{ width: '100%', height: '100%' }}
            >
              <Geographies geography={geoUrl}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="#E2E8F0"
                      stroke="#CBD5E1"
                      strokeWidth={0.5}
                      style={{
                        default: { outline: 'none' },
                        hover: { fill: '#CBD5E1', outline: 'none' },
                        pressed: { outline: 'none' },
                      }}
                    />
                  ))
                }
              </Geographies>

              {/* Future Corridors (Gray dashed lines) */}
              <Line from={[78.9629, 20.5937]} to={[53.8478, 23.4241]} stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="4 4" />
              <Line from={[103.8198, 1.3521]} to={[113.9213, -0.7893]} stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="4 4" />
              <Line from={[78.9629, 20.5937]} to={[-1.1743, 52.3555]} stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="4 4" />

              {/* Active Corridor */}
              <Line
                from={[78.9629, 20.5937]}
                to={[103.8198, 1.3521]}
                stroke="#0056D2"
                strokeWidth={2.5}
                strokeDasharray="6 4"
              />

              {/* Markers */}
              {/* India */}
              <Marker coordinates={[78.9629, 20.5937]}>
                <circle r={6} fill="#0056D2" />
                <text textAnchor="middle" y={20} style={{ fontFamily: 'var(--font-inter)', fontSize: '12px', fill: '#0A2540', fontWeight: 600 }}>
                  India
                </text>
              </Marker>
              
              {/* Singapore */}
              <Marker coordinates={[103.8198, 1.3521]}>
                <circle r={6} fill="#16A34A" />
                <text textAnchor="middle" y={20} style={{ fontFamily: 'var(--font-inter)', fontSize: '12px', fill: '#0A2540', fontWeight: 600 }}>
                  Singapore
                </text>
              </Marker>

              {/* Future Nodes */}
              <Marker coordinates={[53.8478, 23.4241]}>
                <circle r={4} fill="#94A3B8" />
                <text textAnchor="end" x={-8} y={4} style={{ fontFamily: 'var(--font-inter)', fontSize: '10px', fill: '#64748B' }}>
                  UAE (Phase 2)
                </text>
              </Marker>
              <Marker coordinates={[113.9213, -0.7893]}>
                <circle r={4} fill="#94A3B8" />
                <text textAnchor="start" x={8} y={4} style={{ fontFamily: 'var(--font-inter)', fontSize: '10px', fill: '#64748B' }}>
                  Indonesia (Phase 2)
                </text>
              </Marker>
              <Marker coordinates={[-1.1743, 52.3555]}>
                <circle r={4} fill="#94A3B8" />
                <text textAnchor="start" x={8} y={4} style={{ fontFamily: 'var(--font-inter)', fontSize: '10px', fill: '#64748B' }}>
                  UK (Phase 3)
                </text>
              </Marker>
              
              {/* Active Corridor Badge */}
              <Marker coordinates={[91.3913, 10.9729]}>
                <rect x={-50} y={-12} width={100} height={24} rx={12} fill="#0056D2" />
                <text textAnchor="middle" y={4} style={{ fontFamily: 'var(--font-inter)', fontSize: '9px', fill: '#FFFFFF', fontWeight: 600, letterSpacing: '0.05em' }}>
                  IN ↔ SG CORRIDOR
                </text>
              </Marker>
            </ComposableMap>
          </div>

          {/* Cards below map */}
          <div className="mt-8 flex flex-col gap-4">
            {phases.map((phase) => {
              const isExpanded = expandedId === phase.id;
              return (
                <div
                  key={phase.id}
                  className={`border rounded-xl bg-white overflow-hidden transition-colors cursor-pointer ${
                    isExpanded ? 'border-royal shadow-sm' : 'border-gray-border hover:border-gray-300'
                  }`}
                  onClick={() => setExpandedId(isExpanded ? '' : phase.id)}
                >
                  <div className="px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <h3 className="font-semibold text-navy text-lg">{phase.title}</h3>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          phase.status === 'Active'
                            ? 'bg-emerald/10 text-emerald'
                            : phase.status === 'Planned'
                            ? 'bg-royal/10 text-royal'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {phase.status}
                      </span>
                    </div>
                    <div className="text-gray-400">
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </div>
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' as const }}
                      >
                        <div className="px-6 pb-5 pt-1 text-gray-text border-t border-gray-100">
                          {phase.description}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
