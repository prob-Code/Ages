'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ArrowRight, ShieldCheck, Zap, DollarSign, Clock, RefreshCw, Layers, CheckCircle2, AlertTriangle, Ship, Plane, Truck, Activity, Cpu } from 'lucide-react';
import { ComposableMap, Geographies, Geography, Marker, Line } from 'react-simple-maps';

interface Country {
  code: string;
  name: string;
  flag: string;
  dpiIdentity: string;
  dpiPayment: string;
  dpiCustoms: string;
  coords: { x: number; y: number };
  geoCoords: [number, number];
}

const COUNTRIES: Country[] = [
  { code: 'IN', name: 'India', flag: '🇮🇳', dpiIdentity: 'Aadhaar / Udyam', dpiPayment: 'UPI', dpiCustoms: 'Icegate AI', coords: { x: 670, y: 190 }, geoCoords: [78.9629, 20.5937] },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬', dpiIdentity: 'Singpass / UEN', dpiPayment: 'PayNow', dpiCustoms: 'TradeNet SG', coords: { x: 740, y: 240 }, geoCoords: [103.8198, 1.3521] },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', dpiIdentity: 'UAE Pass', dpiPayment: 'Aani / Buna', dpiCustoms: 'Dubai Trade', coords: { x: 590, y: 180 }, geoCoords: [53.8478, 23.4241] },
  { code: 'DE', name: 'Germany (EU)', flag: '🇩🇪', dpiIdentity: 'eIDAS 2.0', dpiPayment: 'TIPS / SEPA', dpiCustoms: 'ATLAS Single Window', coords: { x: 500, y: 110 }, geoCoords: [10.4515, 51.1657] },
  { code: 'US', name: 'United States', flag: '🇺🇸', dpiIdentity: 'Login.gov / SAM', dpiPayment: 'FedNow / RTP', dpiCustoms: 'ACE Customs', coords: { x: 230, y: 130 }, geoCoords: [-95.7129, 37.0902] },
  { code: 'BR', name: 'Brazil', flag: '🇧🇷', dpiIdentity: 'Gov.br ID', dpiPayment: 'Pix', dpiCustoms: 'Siscomex', coords: { x: 330, y: 280 }, geoCoords: [-51.9253, -14.2350] },
  { code: 'JP', name: 'Japan', flag: '🇯🇵', dpiIdentity: 'My Number ID', dpiPayment: 'Zengin / PayPay', dpiCustoms: 'NACCS Customs', coords: { x: 840, y: 140 }, geoCoords: [138.2529, 36.2048] },
  { code: 'VN', name: 'Vietnam', flag: '🇻🇳', dpiIdentity: 'VNeID', dpiPayment: 'Napas 247', dpiCustoms: 'VNACCS', coords: { x: 730, y: 210 }, geoCoords: [108.2772, 14.0583] },
  { code: 'KE', name: 'Kenya', flag: '🇰🇪', dpiIdentity: 'Huduma Namba', dpiPayment: 'M-Pesa / PAPSS', dpiCustoms: 'SIMBA System', coords: { x: 550, y: 250 }, geoCoords: [37.9062, -0.0236] },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', dpiIdentity: 'myGovID', dpiPayment: 'NPP PayID', dpiCustoms: 'Integrated Cargo', coords: { x: 830, y: 310 }, geoCoords: [133.7751, -25.2744] }
];

const COMMODITIES = [
  { id: 'semiconductors', name: 'High-Tech Semiconductors', hsCode: '8542.31.00', baseTariff: 8, ftaTariff: 0, stdDays: 4.0, dpiDays: 0.2 },
  { id: 'textiles', name: 'Textiles & Handloom Silk', hsCode: '5007.20.10', baseTariff: 10, ftaTariff: 0, stdDays: 5.5, dpiDays: 0.3 },
  { id: 'pharma', name: 'Essential Pharmaceuticals', hsCode: '3004.90.99', baseTariff: 12, ftaTariff: 2, stdDays: 7.0, dpiDays: 0.5 },
  { id: 'agri', name: 'Organic Agricultural Goods', hsCode: '1006.30.20', baseTariff: 15, ftaTariff: 3, stdDays: 6.5, dpiDays: 0.4 },
  { id: 'ev_battery', name: 'EV Battery Components', hsCode: '8507.60.00', baseTariff: 7, ftaTariff: 0, stdDays: 4.5, dpiDays: 0.25 },
  { id: 'machinery', name: 'Precision Industrial Machinery', hsCode: '8458.11.00', baseTariff: 9, ftaTariff: 1, stdDays: 6.0, dpiDays: 0.4 }
];

export default function GlobalTradeSimulator() {
  const [origin, setOrigin] = useState<string>('IN');
  const [destination, setDestination] = useState<string>('SG');
  const [commodityId, setCommodityId] = useState<string>('semiconductors');
  const [shipmentValue, setShipmentValue] = useState<number>(105000);
  const [freightMode, setFreightMode] = useState<'sea' | 'air' | 'express'>('sea');
  const [useAEGISDPI, setUseAEGISDPI] = useState<boolean>(true);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  const originCountry = COUNTRIES.find(c => c.code === origin) || COUNTRIES[0];
  const destCountry = COUNTRIES.find(c => c.code === destination) || COUNTRIES[1];
  const commodity = COMMODITIES.find(c => c.id === commodityId) || COMMODITIES[0];

  // Calculations
  const hasFTA = (origin === 'IN' && destination === 'SG') || (origin === 'SG' && destination === 'IN') || (origin === 'DE' && destination === 'SG');
  const appliedTariff = useAEGISDPI && hasFTA ? commodity.ftaTariff : (useAEGISDPI ? Math.max(0, commodity.baseTariff - 4) : commodity.baseTariff);
  const tariffCost = Math.round((shipmentValue * appliedTariff) / 100);
  const stdTariffCost = Math.round((shipmentValue * commodity.baseTariff) / 100);
  const dutiesSaved = Math.max(0, stdTariffCost - tariffCost);

  const fxFeePct = useAEGISDPI ? 0.3 : 2.8;
  const fxFee = Math.round((shipmentValue * fxFeePct) / 100);
  const fxSavings = Math.round((shipmentValue * (2.8 - 0.3)) / 100);

  const clearanceHours = useAEGISDPI ? Math.round(commodity.dpiDays * 24) : Math.round(commodity.stdDays * 24);
  const riskScore = Math.round(Math.min(98, Math.max(4, 12 + (origin === destCountry.code ? 0 : 5))));

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 500);
  };

  return (
    <section id="trade-simulator" className="py-20 bg-white text-[#0A2540] relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#0056D2_1px,transparent_1px)] opacity-5 [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0056D2]/10 border border-[#0056D2]/20 text-[#0056D2] text-xs font-mono font-semibold uppercase tracking-wider mb-3">
            <Globe className="w-3.5 h-3.5 animate-spin [animation-duration:12s]" />
            Live Bilateral Trade Engine • Global DPI Matrix
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-3">
            International Trade Input & Output Simulator
          </h2>
          <p className="text-sm md:text-base text-slate-600">
            Simulate live cross-border trade transactions between any two nations in the world backed by federated Digital Public Infrastructure.
          </p>
        </div>

        {/* Simulator Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Inputs Panel (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-gray-200 rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <h3 className="text-sm font-bold text-[#0A2540] flex items-center gap-2 font-mono">
                <Layers className="w-4 h-4 text-[#0056D2]" />
                TRADE TRANSACTION INPUTS
              </h3>
              <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 border border-emerald-200 px-2 py-0.5 rounded font-bold">
                SYSTEM LIVE
              </span>
            </div>

            {/* Country Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-mono text-slate-500 mb-1.5 uppercase">1. Origin Country</label>
                <select
                  value={origin}
                  onChange={(e) => {
                    setOrigin(e.target.value);
                    if (e.target.value === destination) {
                      setDestination(COUNTRIES.find(c => c.code !== e.target.value)?.code || 'SG');
                    }
                  }}
                  className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-[#0A2540] font-medium focus:border-[#0056D2] focus:outline-none"
                >
                  {COUNTRIES.map(c => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} - {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-500 mb-1.5 uppercase">2. Destination Country</label>
                <select
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value);
                    if (e.target.value === origin) {
                      setOrigin(COUNTRIES.find(c => c.code !== e.target.value)?.code || 'IN');
                    }
                  }}
                  className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-[#0A2540] font-medium focus:border-[#0056D2] focus:outline-none"
                >
                  {COUNTRIES.map(c => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.code} - {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Commodity */}
            <div>
              <label className="block text-[11px] font-mono text-slate-500 mb-1.5 uppercase">3. Commodity & HS Code</label>
              <select
                value={commodityId}
                onChange={(e) => setCommodityId(e.target.value)}
                className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-[#0A2540] font-medium focus:border-[#0056D2] focus:outline-none"
              >
                {COMMODITIES.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name} (HS: {c.hsCode})
                  </option>
                ))}
              </select>
            </div>

            {/* Shipment Value Slider */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[11px] font-mono text-slate-500 uppercase">4. Shipment Value ($ USD)</label>
                <span className="text-sm font-mono font-bold text-[#0056D2]">${shipmentValue.toLocaleString()} USD</span>
              </div>
              <input
                type="range"
                min={5000}
                max={500000}
                step={5000}
                value={shipmentValue}
                onChange={(e) => setShipmentValue(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0056D2]"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>$5,000</span>
                <span>$250,000</span>
                <span>$500,000</span>
              </div>
            </div>

            {/* Freight Mode Buttons */}
            <div>
              <label className="block text-[11px] font-mono text-slate-500 mb-1.5 uppercase">5. Freight Logistics Mode</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setFreightMode('sea')}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    freightMode === 'sea'
                      ? 'bg-[#0056D2] border-[#0056D2] text-white shadow-md'
                      : 'bg-[#F8FAFC] border-gray-200 text-slate-500 hover:text-[#0A2540]'
                  }`}
                >
                  <Ship className="w-3.5 h-3.5" /> Maritime
                </button>
                <button
                  onClick={() => setFreightMode('air')}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    freightMode === 'air'
                      ? 'bg-[#0056D2] border-[#0056D2] text-white shadow-md'
                      : 'bg-[#F8FAFC] border-gray-200 text-slate-500 hover:text-[#0A2540]'
                  }`}
                >
                  <Plane className="w-3.5 h-3.5" /> Air Freight
                </button>
                <button
                  onClick={() => setFreightMode('express')}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                    freightMode === 'express'
                      ? 'bg-[#0056D2] border-[#0056D2] text-white shadow-md'
                      : 'bg-[#F8FAFC] border-gray-200 text-slate-500 hover:text-[#0A2540]'
                  }`}
                >
                  <Truck className="w-3.5 h-3.5" /> Express
                </button>
              </div>
            </div>

            {/* AEGIS DPI Toggle */}
            <div className="bg-[#F8FAFC] p-3 rounded-xl border border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className={`w-5 h-5 ${useAEGISDPI ? 'text-emerald-600' : 'text-slate-400'}`} />
                <div>
                  <span className="text-xs font-bold text-[#0A2540] block">AEGIS Global DPI Engine</span>
                  <span className="text-[10px] text-slate-500">Zero-Knowledge Trust & Automated Customs</span>
                </div>
              </div>
              <button
                onClick={() => setUseAEGISDPI(!useAEGISDPI)}
                className={`w-11 h-6 rounded-full p-1 transition-colors ${
                  useAEGISDPI ? 'bg-emerald-600' : 'bg-gray-300'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  useAEGISDPI ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Run Button */}
            <button
              onClick={handleSimulate}
              disabled={isSimulating}
              className="w-full bg-[#0056D2] hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 font-mono text-xs uppercase"
            >
              {isSimulating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Processing DPI Calculations...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  Run Bilateral Trade Simulation
                </>
              )}
            </button>
          </div>

          {/* Right Column: Live Output & Vector World Map (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            {/* World Map Vector Graphic */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-mono text-slate-500 uppercase">LIVE CORRIDOR VISUALIZER</span>
                <span className="text-xs font-mono text-[#0056D2] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#0056D2] animate-pulse" />
                  {originCountry.flag} {originCountry.code} ➔ {destCountry.flag} {destCountry.code} CORRIDOR
                </span>
              </div>

              {/* High-Tech World Grid SVG Map */}
              <div className="relative aspect-[2.3/1] bg-[#F8FAFC] rounded-xl border border-gray-200 overflow-hidden">
                <ComposableMap projection="geoMercator" projectionConfig={{ scale: 120 }}>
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
                  
                  {/* All Country Pins */}
                  {COUNTRIES.map(c => (
                    <Marker key={c.code} coordinates={c.geoCoords}>
                      <circle r="3" fill="#94A3B8" />
                    </Marker>
                  ))}

                  {/* Animated Route Path */}
                  <Line
                    from={originCountry.geoCoords}
                    to={destCountry.geoCoords}
                    stroke={useAEGISDPI ? '#16A34A' : '#0056D2'}
                    strokeWidth={2}
                    strokeDasharray="6 6"
                    className="animate-pulse"
                    id="tradeRoute"
                  />

                  {/* Live Animated Containers Traversing Route */}
                  <Marker coordinates={originCountry.geoCoords}>
                    <g>
                      <rect x="-8" y="-4" width="16" height="8" fill={useAEGISDPI ? '#4ADE80' : '#60A5FA'} rx="2" />
                      <animateMotion 
                        dur="3s" 
                        repeatCount="indefinite"
                      >
                        <mpath href="#tradeRoute" />
                      </animateMotion>
                    </g>
                  </Marker>
                  <Marker coordinates={originCountry.geoCoords}>
                    <g>
                      <rect x="-8" y="-4" width="16" height="8" fill={useAEGISDPI ? '#22C55E' : '#3B82F6'} rx="2" />
                      <animateMotion 
                        dur="3s" 
                        begin="1.5s"
                        repeatCount="indefinite"
                      >
                        <mpath href="#tradeRoute" />
                      </animateMotion>
                    </g>
                  </Marker>

                  {/* Origin Node Pin */}
                  <Marker coordinates={originCountry.geoCoords}>
                    <circle r="12" fill="#0056D2" opacity="0.2" className="animate-ping" />
                    <circle r="7" fill="#0056D2" stroke="white" strokeWidth="2" />
                    <text y={20} fill="#0A2540" fontSize="11" fontWeight="bold" textAnchor="middle">
                      {originCountry.flag} {originCountry.code}
                    </text>
                  </Marker>

                  {/* Destination Node Pin */}
                  <Marker coordinates={destCountry.geoCoords}>
                    <circle r="14" fill="#16A34A" opacity="0.2" className="animate-ping" />
                    <circle r="8" fill="#16A34A" stroke="white" strokeWidth="2" />
                    <text y={22} fill="#15803D" fontSize="11" fontWeight="bold" textAnchor="middle">
                      {destCountry.flag} {destCountry.code}
                    </text>
                  </Marker>
                </ComposableMap>
              </div>

              {/* Bilateral Protocol Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                <div className="bg-[#F8FAFC] p-3 rounded-xl border border-gray-200">
                  <span className="text-[10px] font-mono text-slate-500 block">Identity Bridge</span>
                  <span className="text-xs font-bold text-[#0A2540] block mt-0.5">{originCountry.dpiIdentity} ↔ {destCountry.dpiIdentity}</span>
                  <span className="text-[10px] text-emerald-600 font-mono mt-0.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> ZKP Tokenized
                  </span>
                </div>
                <div className="bg-[#F8FAFC] p-3 rounded-xl border border-gray-200">
                  <span className="text-[10px] font-mono text-slate-500 block">Payment Rail Clearing</span>
                  <span className="text-xs font-bold text-[#0A2540] block mt-0.5">{originCountry.dpiPayment} ↔ {destCountry.dpiPayment}</span>
                  <span className="text-[10px] text-emerald-600 font-mono mt-0.5 flex items-center gap-1">
                    <Zap className="w-3 h-3" /> Sub-2s Instant
                  </span>
                </div>
                <div className="bg-[#F8FAFC] p-3 rounded-xl border border-gray-200">
                  <span className="text-[10px] font-mono text-slate-500 block">Customs Portal Sync</span>
                  <span className="text-xs font-bold text-[#0A2540] block mt-0.5">{originCountry.dpiCustoms} ↔ {destCountry.dpiCustoms}</span>
                  <span className="text-[10px] text-emerald-600 font-mono mt-0.5 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Auto-Cleared
                  </span>
                </div>
              </div>
            </div>

            {/* Output Metric Telemetry Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-white border border-gray-200 rounded-xl p-3.5 shadow-sm">
                <span className="text-[10px] font-mono text-slate-500 block">Customs Clearance</span>
                <span className="text-xl font-bold font-mono text-emerald-600 mt-1 block">{clearanceHours} Hours</span>
                <span className="text-[10px] text-slate-500 block mt-0.5">Vs 72h Traditional</span>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-3.5 shadow-sm">
                <span className="text-[10px] font-mono text-slate-500 block">Duty & Tariff Due</span>
                <span className="text-xl font-bold font-mono text-[#0056D2] mt-1 block">${tariffCost.toLocaleString()}</span>
                <span className="text-[10px] text-emerald-600 block mt-0.5">Saved ${dutiesSaved.toLocaleString()}</span>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-3.5 shadow-sm">
                <span className="text-[10px] font-mono text-slate-500 block">FX Settlement Fee</span>
                <span className="text-xl font-bold font-mono text-[#0056D2] mt-1 block">${fxFee.toLocaleString()} ({fxFeePct}%)</span>
                <span className="text-[10px] text-emerald-600 block mt-0.5">Saved ${fxSavings.toLocaleString()}</span>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-3.5 shadow-sm">
                <span className="text-[10px] font-mono text-slate-500 block">AI Risk Rating</span>
                <span className="text-xl font-bold font-mono text-emerald-600 mt-1 block">{riskScore}/100</span>
                <span className="text-[10px] text-emerald-600 block mt-0.5">PASS (Verified)</span>
              </div>
            </div>

            {/* AI Reasoning Verdict */}
            <div className="bg-white border border-[#0056D2]/30 rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                <span className="text-[11px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
                  AEGIS AI VERDICT & TELEMETRY
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                <strong className="text-[#0A2540]">Cleared for Dispatch.</strong> Shipment of <span className="text-[#0056D2] font-bold">{commodity.name}</span> (${shipmentValue.toLocaleString()} USD) from <span className="text-[#0A2540] font-semibold">{originCountry.flag} {originCountry.name}</span> to <span className="text-[#0A2540] font-semibold">{destCountry.flag} {destCountry.name}</span> has passed cross-border identity verification ({originCountry.dpiIdentity} ↔ {destCountry.dpiIdentity}) with Zero-Knowledge encryption.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
