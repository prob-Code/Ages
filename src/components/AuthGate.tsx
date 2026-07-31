'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Building2, UserCheck, Lock, ArrowRight, CheckCircle2, Globe, Cpu, Smartphone, Key } from 'lucide-react';

interface AuthGateProps {
  onSelectRole: (role: 'gov' | 'business' | 'overview') => void;
  currentRole: 'gov' | 'business' | 'overview' | null;
}

export default function AuthGate({ onSelectRole, currentRole }: AuthGateProps) {
  const [isOpen, setIsOpen] = useState<boolean>(!currentRole);
  const [selectedPersona, setSelectedPersona] = useState<'gov' | 'business' | 'overview'>('gov');
  const [govEmail, setGovEmail] = useState<string>('officer.singapore@trade.gov.sg');
  const [govAuthKey, setGovAuthKey] = useState<string>('SINGPASS-OFFICER-8842-SEC');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    setTimeout(() => {
      onSelectRole(selectedPersona);
      setIsOpen(false);
    }, 400);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white border border-[#0056D2] rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl text-[#0A2540] relative font-sans"
      >
        {/* Top Header Banner */}
        <div className="bg-[#F8FAFC] p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0056D2] text-white flex items-center justify-center font-extrabold text-lg shadow-lg">
              A
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#0056D2] uppercase tracking-widest block">
                FEDERATED DPI DECISION INTELLIGENCE PLATFORM
              </span>
              <h2 className="text-xl font-extrabold text-[#0A2540]">
                AEGIS System Access Gate
              </h2>
            </div>
          </div>
          <span className="text-xs font-mono text-[#16A34A] bg-[#16A34A]/10 border border-[#16A34A]/40 px-3 py-1 rounded-full font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-pulse" />
            SECURE ACCESS GATE
          </span>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-8 space-y-6">
          <p className="text-sm text-slate-600 leading-relaxed text-center max-w-xl mx-auto">
            AEGIS connects existing Digital Public Infrastructure (DPI) through standardized APIs and a multi-agent AI system across identity, payments, customs, immigration, trade, and logistics. Select your access role:
          </p>

          {/* Role Cards Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Card 1: Government Official */}
            <div
              onClick={() => setSelectedPersona('gov')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                selectedPersona === 'gov'
                  ? 'bg-[#0056D2]/10 border-[#0056D2] ring-2 ring-[#0056D2]/20 shadow-lg'
                  : 'bg-[#F1F5F9] border-gray-200 opacity-80 hover:opacity-100 hover:border-gray-300'
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#0056D2] text-white flex items-center justify-center mb-3">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-[#0A2540] mb-1">Government Official</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Real-time policy simulation, trade surveillance, anomaly detection & explainable AI support.
                </p>
              </div>
              <span className="text-[10px] font-mono text-[#0056D2] mt-4 block font-semibold">
                ● Requires Official Credentials
              </span>
            </div>

            {/* Card 2: Business & Citizen */}
            <div
              onClick={() => setSelectedPersona('business')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                selectedPersona === 'business'
                  ? 'bg-[#16A34A]/10 border-[#16A34A] ring-2 ring-[#16A34A]/20 shadow-lg'
                  : 'bg-[#F1F5F9] border-gray-200 opacity-80 hover:opacity-100 hover:border-gray-300'
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#16A34A] text-white flex items-center justify-center mb-3">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-[#0A2540] mb-1">Business & Citizen</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  AEGIS Connect app, UPI-PayNow cross-border payments, digital identity & trade tools.
                </p>
              </div>
              <span className="text-[10px] font-mono text-[#16A34A] mt-4 block font-semibold">
                ● Instant DPI Identity Auth
              </span>
            </div>

            {/* Card 3: Platform Overview */}
            <div
              onClick={() => setSelectedPersona('overview')}
              className={`p-5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                selectedPersona === 'overview'
                  ? 'bg-purple-100 border-purple-500 ring-2 ring-purple-500/20 shadow-lg'
                  : 'bg-[#F1F5F9] border-gray-200 opacity-80 hover:opacity-100 hover:border-gray-300'
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center mb-3">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-[#0A2540] mb-1">Full Ecosystem</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Complete combined overview for executive decision-makers and international delegations.
                </p>
              </div>
              <span className="text-[10px] font-mono text-purple-600 mt-4 block font-semibold">
                ● Combined Architecture View
              </span>
            </div>
          </div>

          {/* Conditional Login Input Form */}
          <form onSubmit={handleLogin} className="bg-[#F8FAFC] border border-gray-200 rounded-2xl p-5 space-y-4">
            {selectedPersona === 'gov' ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[#0056D2] font-bold">
                  <Lock className="w-4 h-4 text-[#0056D2]" />
                  GOVERNMENT SSO & SECURITY CLEARANCE
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase">Government Official Email</label>
                    <input
                      type="email"
                      value={govEmail}
                      onChange={(e) => setGovEmail(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs text-[#0A2540] focus:border-[#0056D2] focus:outline-none font-mono"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 mb-1 uppercase">Singpass / Aadhaar Token ID</label>
                    <input
                      type="text"
                      value={govAuthKey}
                      onChange={(e) => setGovAuthKey(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs text-[#0A2540] focus:border-[#0056D2] focus:outline-none font-mono"
                      required
                    />
                  </div>
                </div>
              </div>
            ) : selectedPersona === 'business' ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#16A34A] font-bold">
                  <UserCheck className="w-4 h-4 text-[#16A34A]" />
                  AUTHENTICATING VIA NATIONAL DPI IDENTITY (UPI / PAYNOW / AADHAAR)
                </div>
                <p className="text-xs text-slate-600">
                  You will be logged in with zero-knowledge verifiable credentials linked to your merchant registration.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-purple-600 font-bold">
                  <Globe className="w-4 h-4 text-purple-600" />
                  FULL PLATFORM ECOSYSTEM EXPLORATION MODE
                </div>
                <p className="text-xs text-slate-600">
                  Accessing the unified AEGIS Decision Intelligence OS & AEGIS Connect framework.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#0056D2] hover:bg-blue-700 text-white font-mono font-bold py-3.5 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
            >
              {isAuthenticated ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] animate-bounce" />
                  CREDENTIALS VERIFIED • LAUNCHING PLATFORM...
                </>
              ) : (
                <>
                  <span>Authenticate & Launch AEGIS OS ({selectedPersona.toUpperCase()})</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
