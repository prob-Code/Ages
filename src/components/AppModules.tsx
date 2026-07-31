'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const modules = [
  {
    title: 'Business Services',
    accent: 'border-royal',
    titleColor: 'text-royal',
    icon: <svg className="w-8 h-8 text-royal mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>,
    items: [
      'Trusted Digital Identity',
      'Secure Digital Services',
      'AI-driven Compliance',
      'Cross-border Trade',
      'Logistics Connectivity'
    ]
  },
  {
    title: 'Citizen Connect',
    accent: 'border-emerald',
    titleColor: 'text-emerald',
    icon: <svg className="w-8 h-8 text-emerald mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>,
    items: [
      'UPI-PayNow Seamless Payments',
      'Trusted Identity Verification',
      'Healthcare Data Portability',
      'Immigration Fast-track',
      'Unified Service Access'
    ]
  },
  {
    title: 'Government Governance',
    accent: 'border-navy',
    titleColor: 'text-navy',
    icon: <svg className="w-8 h-8 text-navy mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"></path></svg>,
    items: [
      'Real-time Policy Recommendations',
      'Explainable Decision Support',
      'Compliance Verification',
      'Automated Risk Assessment',
      'Multi-agent AI Analysis'
    ]
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

export default function AppModules() {
  const [selectedModule, setSelectedModule] = useState<{title: string, item: string, accent: string, titleColor: string} | null>(null)

  return (
    <section id="app-modules" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">AEGIS Modules</h2>
          <p className="text-xl text-gray-text max-w-3xl mx-auto">AI-driven, transparent, and globally interoperable digital public infrastructure tailored for every user.</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {modules.map((mod, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`bg-white rounded-2xl p-8 shadow-sm border border-gray-border border-t-4 ${mod.accent} flex flex-col h-full`}
            >
              {mod.icon}
              <h3 className={`text-2xl font-bold mb-6 ${mod.titleColor}`}>{mod.title}</h3>
              
              <ul className="space-y-4 flex-grow">
                {mod.items.map((item, itemIdx) => (
                  <li 
                    key={itemIdx} 
                    onClick={() => setSelectedModule({ title: mod.title, item, accent: mod.accent, titleColor: mod.titleColor })}
                    className="flex items-center cursor-pointer group p-2 -ml-2 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <svg className={`w-5 h-5 mr-3 flex-shrink-0 ${mod.titleColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="text-sm text-navy font-medium group-hover:translate-x-1 transition-transform">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <AnimatePresence>
          {selectedModule && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedModule(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className={`bg-white rounded-2xl p-8 max-w-md w-full shadow-xl relative overflow-hidden border-t-4 ${selectedModule.accent}`}
              >
                <button 
                  onClick={() => setSelectedModule(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-navy transition-colors"
                  aria-label="Close modal"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
                
                <div className="mb-2">
                  <span className={`text-xs font-bold uppercase tracking-wider ${selectedModule.titleColor}`}>
                    {selectedModule.title}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-navy mb-4">{selectedModule.item}</h3>
                
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Dive into the details of {selectedModule.item}. This component of the {selectedModule.title} module ensures compliance, security, and high efficiency tailored to the modern digital infrastructure standard.
                </p>
                
                <div className="flex items-center gap-3 text-sm font-medium text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <svg className="w-5 h-5 text-emerald" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  Module Active & Verified
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
