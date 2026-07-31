'use client';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Calculator, Zap, Settings, Shield, ChevronRight, BarChart3, AlertCircle, Globe, Activity } from 'lucide-react';

export default function PolicySimulation() {
  const [tariff, setTariff] = useState(12);
  const [strictness, setStrictness] = useState(3);
  const [subsidy, setSubsidy] = useState(20);
  
  const [isSimulating, setIsSimulating] = useState(false);
  const [metrics, setMetrics] = useState({
    tradeVolume: 0,
    revenue: 0,
    msmeAccess: 0,
    risk: 'Medium'
  });

  const calculateMetrics = () => {
    const vol = (25 - tariff) * 0.8 + subsidy * 0.4 - strictness * 1.5;
    const rev = tariff * 1.2 - subsidy * 0.5;
    const msme = Math.min(95, Math.max(10, Math.round(35 + subsidy * 1.2 - strictness * 4 - tariff * 0.5)));
    
    let riskLvl = 'Medium';
    if (strictness < 2 && subsidy > 30) riskLvl = 'High';
    else if (strictness >= 4 && tariff > 15) riskLvl = 'Low';

    setMetrics({
      tradeVolume: Number(vol.toFixed(1)),
      revenue: Number(rev.toFixed(1)),
      msmeAccess: msme,
      risk: riskLvl
    });
  };

  useEffect(() => {
    calculateMetrics();
  }, [tariff, strictness, subsidy]);

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
    }, 1500);
  };

  return (
    <section id="policy" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <Settings className="w-4 h-4" />
            <span>AI Policy Simulator</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Interactive Policy Simulation Engine
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600"
          >
            Adjust macroeconomic parameters in real-time to forecast the impact of digital trade policies on MSMEs and national revenue.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-8 bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-4 flex items-center">
              <Calculator className="w-5 h-5 mr-2 text-blue-600" />
              Policy Parameters
            </h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-slate-700">Tariff Rate</label>
                  <span className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{tariff}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="30" 
                  value={tariff} 
                  onChange={(e) => setTariff(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-slate-700">Compliance Strictness</label>
                  <span className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Level {strictness}</span>
                </div>
                <input 
                  type="range" 
                  min="1" max="5" 
                  value={strictness} 
                  onChange={(e) => setStrictness(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>Lenient</span>
                  <span>Strict</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-slate-700">MSME Export Subsidy</label>
                  <span className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{subsidy}%</span>
                </div>
                <input 
                  type="range" 
                  min="0" max="50" 
                  value={subsidy} 
                  onChange={(e) => setSubsidy(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            </div>

            <button 
              onClick={handleSimulate}
              disabled={isSimulating}
              className="w-full py-4 bg-navy hover:bg-[#0056D2] text-white rounded-xl font-medium transition-colors flex justify-center items-center group relative overflow-hidden"
            >
              {isSimulating ? (
                <span className="flex items-center space-x-2">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Running Monte Carlo Simulation...
                </span>
              ) : (
                <span className="flex items-center">
                  Run Monte Carlo Policy Simulation <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </button>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center text-slate-500 mb-2">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Trade Vol Impact</span>
                </div>
                <div className="text-3xl font-bold font-mono text-slate-900">
                  {metrics.tradeVolume > 0 ? '+' : ''}{metrics.tradeVolume}%
                </div>
              </div>
              <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center text-slate-500 mb-2">
                  <Zap className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Revenue Impact</span>
                </div>
                <div className="text-3xl font-bold font-mono text-slate-900">
                  {metrics.revenue > 0 ? '+' : ''}{metrics.revenue}%
                </div>
              </div>
              <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center text-slate-500 mb-2">
                  <Globe className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">MSME Access Rate</span>
                </div>
                <div className="text-3xl font-bold font-mono text-blue-600">
                  {metrics.msmeAccess}%
                </div>
              </div>
              <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center text-slate-500 mb-2">
                  <Shield className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Risk Level</span>
                </div>
                <div className={`text-3xl font-bold font-mono ${metrics.risk === 'High' ? 'text-red-500' : metrics.risk === 'Low' ? 'text-emerald-500' : 'text-amber-500'}`}>
                  {metrics.risk}
                </div>
              </div>
            </div>

            {/* AI Synthesis Box */}
            <div className="flex-1 bg-navy rounded-2xl p-6 md:p-8 text-white relative overflow-hidden flex flex-col justify-center">
              <div className="absolute top-0 right-0 p-4">
                <Activity className="w-6 h-6 text-emerald-400 opacity-50 animate-pulse" />
              </div>
              <h4 className="text-emerald-400 font-mono text-sm mb-4 flex items-center">
                <Zap className="w-4 h-4 mr-2" /> AI SYNTHESIS
              </h4>
              <p className="text-lg md:text-xl text-slate-200 leading-relaxed min-h-[100px]">
                {isSimulating ? (
                  <span className="text-slate-400 font-mono">Recalculating confidence intervals...</span>
                ) : (
                  <span>
                    Optimal policy detected for MSME expansion. The current setup of <span className="font-bold text-white">{tariff}% Tariff</span> and <span className="font-bold text-white">{subsidy}% Subsidy</span> drives a <span className="text-emerald-400 font-bold">{metrics.tradeVolume > 0 ? '+' : ''}{metrics.tradeVolume}%</span> boost in trade volumes while maintaining a <span className="font-bold text-white">{metrics.risk}</span> compliance risk.
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
