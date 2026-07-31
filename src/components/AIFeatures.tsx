'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const features = [
  {
    title: 'AI Product Translation',
    desc: 'Auto-translate listings across languages',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path></svg>,
    theme: 'bg-royal-light text-royal'
  },
  {
    title: 'AI Customs & Compliance',
    desc: 'Automated export regulation checks',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>,
    theme: 'bg-emerald-light text-emerald'
  },
  {
    title: 'AI Pricing Recommendation',
    desc: 'Smart pricing from market data',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>,
    theme: 'bg-gray-200 text-navy' // Using gray-200 as proxy for navy/10%
  },
  {
    title: 'AI Currency Conversion',
    desc: 'Real-time conversion with fee optimization',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>,
    theme: 'bg-emerald-light text-emerald'
  },
  {
    title: 'AI Trade Document Verification',
    desc: 'Validate invoices, certificates',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>,
    theme: 'bg-gray-200 text-navy'
  },
  {
    title: 'AI Logistics Recommendation',
    desc: 'Optimal shipping routes',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path></svg>,
    theme: 'bg-royal-light text-royal'
  },
  {
    title: 'AI Fraud Detection',
    desc: 'Real-time anomaly detection',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>,
    theme: 'bg-gray-200 text-navy'
  },
  {
    title: 'AI Chat Assistant',
    desc: 'Conversational help for users',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>,
    theme: 'bg-royal-light text-royal'
  },
  {
    title: 'AI Trade Analytics',
    desc: 'Trade volumes, trends, opportunities',
    icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path></svg>,
    theme: 'bg-emerald-light text-emerald'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
}

export default function AIFeatures() {
  const [selectedFeature, setSelectedFeature] = useState<typeof features[0] | null>(null)

  return (
    <section id="ai-features" className="py-20 bg-gray-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">AI-Powered Intelligence</h2>
          <p className="text-xl text-gray-text">Nine AI capabilities that power the AEGIS ecosystem</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              onClick={() => setSelectedFeature(feature)}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg cursor-pointer transition-all duration-300 border border-gray-border"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${feature.theme}`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-navy mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-text">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <AnimatePresence>
          {selectedFeature && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFeature(null)}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-xl relative overflow-hidden"
              >
                <button 
                  onClick={() => setSelectedFeature(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-navy transition-colors"
                  aria-label="Close modal"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
                
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${selectedFeature.theme} mx-auto`}>
                  <div className="scale-150 flex items-center justify-center">
                    {selectedFeature.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-navy mb-4 text-center">{selectedFeature.title}</h3>
                
                <p className="text-slate-600 mb-8 text-center leading-relaxed">
                  Experience intelligent automation with {selectedFeature.title}. This module helps you {selectedFeature.desc.toLowerCase()}, providing real-time insights and unparalleled accuracy to streamline your operations globally.
                </p>
                
                <div className="flex justify-center">
                  <button className="bg-royal text-white px-6 py-3 rounded-xl font-medium hover:bg-royal/90 transition-colors shadow-sm flex items-center group">
                    <span>Try it out</span>
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
