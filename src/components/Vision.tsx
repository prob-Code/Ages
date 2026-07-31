'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ComposableMap, Geographies, Geography, Marker, Line } from 'react-simple-maps';
import FullScreenLiveMap from './FullScreenLiveMap';

export default function Vision() {
  const [isLiveMapOpen, setIsLiveMapOpen] = useState(false);

  return (
    <section id="vision" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0056D2]/10 text-[#0056D2] text-xs font-semibold uppercase tracking-wider mb-4">
            Interactive Global Trade Telemetry
          </div>
          <h2 className="text-4xl font-extrabold text-[#0A2540] mb-4">
            Global Vision & Live DPI Corridors
          </h2>
          <p className="text-xl text-[#64748B]">
            Starting with India–Singapore, scaling to global digital trade corridors.
          </p>
          <p className="text-sm text-[#0056D2] mt-4 font-semibold hover:underline cursor-pointer" onClick={() => setIsLiveMapOpen(true)}>
            💡 Click here or on the map nodes to launch the Corridor Intelligence Console
          </p>
        </div>

        {/* Interactive World Map SVG Container */}
        <div className="relative w-full aspect-[2/1] max-w-5xl mx-auto mb-16 bg-[#F8FAFC] rounded-2xl border border-gray-300 shadow-2xl overflow-hidden flex items-center justify-center p-4">
          <ComposableMap projection="geoMercator" projectionConfig={{ scale: 140, center: [85, 10] }} className="w-full h-full drop-shadow-md">
            <Geographies geography="/features.json">
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#E2E8F0"
                    stroke="#CBD5E1"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: "none" },
                      hover: { outline: "none" },
                      pressed: { outline: "none" },
                    }}
                  />
                ))
              }
            </Geographies>

            {/* Active Corridor Curved Line */}
            <Line
              from={[78.9629, 20.5937]}
              to={[103.8198, 1.3521]}
              stroke="#0056D2"
              strokeWidth={3}
              strokeDasharray="6 6"
              className="animate-pulse cursor-pointer"
              id="visionTradeRoute"
              onClick={() => setIsLiveMapOpen(true)}
            />
            
            {/* Animated Dot on Corridor */}
            <Marker coordinates={[78.9629, 20.5937]}>
              <g className="cursor-pointer" onClick={() => setIsLiveMapOpen(true)}>
                <circle r="4" fill="#0056D2" />
                <animateMotion 
                  dur="3s" 
                  repeatCount="indefinite"
                >
                  <mpath href="#visionTradeRoute" />
                </animateMotion>
              </g>
            </Marker>
            
            {/* Corridor Label - Moved up to prevent overlap */}
            <Marker coordinates={[91.3913, 13.9729]}>
              <g className="cursor-pointer" onClick={() => setIsLiveMapOpen(true)}>
                <rect x="-50" y="-12" width="100" height="24" rx="12" fill="#0056D2" />
                <text y="3" fill="white" fontSize="9" fontWeight="bold" textAnchor="middle">IN ↔ SG CORRIDOR</text>
              </g>
            </Marker>

            {/* Planned Corridors */}
            <Line
              from={[78.9629, 20.5937]}
              to={[53.8478, 23.4241]}
              stroke="#64748B"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              opacity={0.6}
            />
            <Line
              from={[103.8198, 1.3521]}
              to={[113.9213, -0.7893]}
              stroke="#64748B"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              opacity={0.6}
            />

            {/* India Node - Adjusted labels to prevent overlap */}
            <Marker coordinates={[78.9629, 20.5937]}>
              <g onClick={() => setIsLiveMapOpen(true)} className="cursor-pointer group">
                <circle r="16" fill="#0056D2" opacity="0.3" className="animate-ping" />
                <circle r="8" fill="#0056D2" stroke="white" strokeWidth="2.5" className="group-hover:scale-125 transition-transform" />
                <text y="-14" fill="#0A2540" fontSize="12" fontWeight="bold" textAnchor="middle">India 🇮🇳</text>
              </g>
            </Marker>

            {/* Singapore Node - Adjusted labels to prevent overlap */}
            <Marker coordinates={[103.8198, 1.3521]}>
              <g onClick={() => setIsLiveMapOpen(true)} className="cursor-pointer group">
                <circle r="16" fill="#16A34A" opacity="0.3" className="animate-ping" />
                <circle r="8" fill="#16A34A" stroke="white" strokeWidth="2.5" className="group-hover:scale-125 transition-transform" />
                <text y="22" fill="#16A34A" fontSize="12" fontWeight="extrabold" textAnchor="middle">Singapore 🇸🇬</text>
              </g>
            </Marker>

            {/* UAE Node */}
            <Marker coordinates={[53.8478, 23.4241]}>
              <circle r="5" fill="#64748B" />
              <text y="-10" fill="#64748B" fontSize="10" textAnchor="middle">UAE</text>
            </Marker>

            {/* Indonesia Node */}
            <Marker coordinates={[113.9213, -0.7893]}>
              <circle r="5" fill="#64748B" />
              <text x="35" y="3" fill="#64748B" fontSize="10" textAnchor="middle">Indonesia</text>
            </Marker>
          </ComposableMap>
        </div>

        <FullScreenLiveMap 
          isOpen={isLiveMapOpen} 
          onClose={() => setIsLiveMapOpen(false)} 
          context="business" 
        />
      </div>
    </section>
  );
}
