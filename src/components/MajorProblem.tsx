'use client';

import { motion } from 'framer-motion';

export default function MajorProblem() {
  return (
    <section id="major-problem" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
            className="text-4xl font-bold text-navy mb-4"
          >
            A Unified DPI Ecosystem
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' as const }}
            className="text-xl text-royal font-medium"
          >
            Empowering Governments, Businesses, and Citizens
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 mb-16">
          {/* Government Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
            className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#0A2540] text-white mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <h3 className="text-2xl font-bold text-navy mb-4">For Governments</h3>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              The platform provides governments with <strong className="text-royal">real-time policy recommendations</strong>, <strong className="text-royal">compliance verification</strong>, <strong className="text-royal">risk assessment</strong>, and <strong className="text-royal">explainable decision support</strong>.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-slate-600">
                <svg className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span>Automated cross-border trade compliance</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <svg className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span>Data-driven policy simulation & impact analysis</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <svg className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span>Proactive fraud and anomaly detection</span>
              </li>
            </ul>
          </motion.div>

          {/* Business & Citizen Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' as const }}
            className="flex-1 bg-royal/5 border border-royal/20 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#0056D2] text-white mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3 className="text-2xl font-bold text-navy mb-4">AEGIS Connect for Businesses & Citizens</h3>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              Through AEGIS Connect, businesses and citizens can access <strong className="text-royal">seamless cross-border payments</strong>, <strong className="text-royal">trusted digital identity</strong>, and <strong className="text-royal">secure digital services</strong> using interoperable national payment systems such as <strong className="text-emerald-600">UPI–PayNow</strong>.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-slate-600">
                <svg className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span>Instant cross-border payment routing (e.g. UPI-PayNow)</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <svg className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span>Unified digital identity verification (e.g. Aadhaar/Singpass)</span>
              </li>
              <li className="flex items-start gap-3 text-slate-600">
                <svg className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                <span>Frictionless access to global markets for MSMEs</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' as const }}
          className="bg-[#0A2540] rounded-xl p-8 text-center"
        >
          <p className="text-xl text-white font-medium leading-relaxed max-w-4xl mx-auto">
            Together, AEGIS creates a unified ecosystem that empowers governments, businesses, and citizens with <span className="text-[#16A34A]">AI-driven, transparent, and globally interoperable digital public infrastructure</span>.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
