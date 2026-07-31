'use client'
import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'

const steps = [
  { id: 1, title: 'Vendor Uploads Product', icon: '🇮🇳' },
  { id: 2, title: 'AI Translates & Checks', icon: '🤖' },
  { id: 3, title: 'Listed in Singapore', icon: '🇸🇬' },
  { id: 4, title: 'Buyer Discovers', icon: '🔍' },
  { id: 5, title: 'Payment Processed', icon: '💳' },
  { id: 6, title: 'Shipment Tracked', icon: '🚚' },
  { id: 7, title: 'Customs Cleared', icon: '🏛️' },
  { id: 8, title: 'Government Insights', icon: '📊' },
]

export default function UseCase() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  })

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <section id="use-case" className="py-20 bg-gray-bg overflow-hidden" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">How It Works</h2>
          <p className="text-xl text-gray-text">A complete cross-border transaction in action</p>
        </div>

        <div className="relative py-12">
          {/* Timeline Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-border -translate-y-1/2" />
          
          {/* Animated Timeline Line (Desktop) */}
          <motion.div 
            className="hidden md:block absolute top-1/2 left-0 h-1 bg-royal -translate-y-1/2 origin-left"
            style={{ scaleX, width: '100%' }}
          />

          {/* Timeline Line (Mobile) */}
          <div className="block md:hidden absolute left-[39px] top-0 bottom-0 w-1 bg-gray-border" />

          {/* Animated Timeline Line (Mobile) */}
          <motion.div 
            className="block md:hidden absolute left-[39px] top-0 w-1 bg-royal origin-top"
            style={{ scaleY: scaleX, height: '100%' }}
          />

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative z-10 gap-8 md:gap-4 overflow-x-auto pb-8 md:pb-0 hide-scrollbar">
            {steps.map((step, index) => {
              const progress = index / (steps.length - 1)
              
              return (
                <div key={step.id} className="flex flex-row md:flex-col items-center gap-4 md:gap-6 min-w-[150px] relative">
                  <motion.div 
                    initial={{ scale: 0.8, backgroundColor: '#E2E8F0', borderColor: '#E2E8F0' }}
                    whileInView={{ 
                      scale: 1, 
                      backgroundColor: '#0056D2', 
                      borderColor: '#0056D2',
                      transition: { delay: index * 0.1, duration: 0.4 } 
                    }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl bg-white border-4 shadow-sm z-10 text-white flex-shrink-0"
                  >
                    {step.icon}
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0, transition: { delay: index * 0.1 + 0.2, duration: 0.4 } }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-left md:text-center"
                  >
                    <span className="text-xs font-bold text-royal mb-1 block">Step {step.id}</span>
                    <h4 className="text-sm font-semibold text-navy leading-tight">{step.title}</h4>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </section>
  )
}
