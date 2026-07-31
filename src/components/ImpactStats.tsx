'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const CountUp = ({ end, prefix = '', suffix = '', decimals = 0 }: { end: number, prefix?: string, suffix?: string, decimals?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const duration = 2000;
      
      const animate = (time: number) => {
        if (!startTime) startTime = time;
        const progress = Math.min((time - startTime) / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 4);
        setCount(end * easeOut);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [isInView, end]);

  return <span ref={ref}>{prefix}{count.toFixed(decimals)}{suffix}</span>;
};

export default function ImpactStats() {
  return (
    <section id="impact" className="py-24 bg-navy text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' as const }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            The Scale of the Challenge
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' as const }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Cross-border trade between India and Singapore faces critical bottlenecks
          </motion.p>
        </div>

        {/* Top Row: 4 Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' as const }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-5xl md:text-6xl font-bold mb-2">
              <CountUp end={23.7} prefix="$" suffix="B" decimals={1} />
            </div>
            <p className="text-gray-300">India-Singapore Bilateral Trade (2024)</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' as const }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="text-5xl md:text-6xl font-bold mb-2">
              <CountUp end={72} suffix=" Hours" />
            </div>
            <p className="text-gray-300">Average Customs Clearance Time</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' as const }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
              </svg>
            </div>
            <div className="text-5xl md:text-6xl font-bold mb-2">
              <CountUp end={40} suffix="%" />
            </div>
            <p className="text-gray-300">MSMEs Unable to Export Due to Compliance</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5, ease: 'easeOut' as const }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
              </svg>
            </div>
            <div className="text-5xl md:text-6xl font-bold mb-2">
              <CountUp end={15} suffix="+" />
            </div>
            <p className="text-gray-300">Government Systems Operating in Silos</p>
          </motion.div>
        </div>

        {/* Bottom Row: 3 Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6, ease: 'easeOut' as const }}
            className="bg-white/10 backdrop-blur rounded-xl border border-white/20 p-6 flex flex-col"
          >
            <h3 className="text-lg font-semibold mb-6 text-center">Customs Clearance</h3>
            <div className="flex items-center justify-between mt-auto">
              <div className="text-red-400 font-medium text-xl">72 hours</div>
              <svg className="w-6 h-6 text-white/50 mx-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div className="text-emerald font-bold text-2xl">4 hours</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.7, ease: 'easeOut' as const }}
            className="bg-white/10 backdrop-blur rounded-xl border border-white/20 p-6 flex flex-col"
          >
            <h3 className="text-lg font-semibold mb-6 text-center">Compliance Cost</h3>
            <div className="flex items-center justify-between mt-auto">
              <div className="text-red-400 font-medium text-lg">$2,500/shipment</div>
              <svg className="w-6 h-6 text-white/50 mx-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div className="text-emerald font-bold text-xl">$150/shipment</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8, ease: 'easeOut' as const }}
            className="bg-white/10 backdrop-blur rounded-xl border border-white/20 p-6 flex flex-col"
          >
            <h3 className="text-lg font-semibold mb-6 text-center">Market Access</h3>
            <div className="flex items-center justify-between mt-auto">
              <div className="text-red-400 font-medium text-lg">2% of MSMEs export</div>
              <svg className="w-6 h-6 text-white/50 mx-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div className="text-emerald font-bold text-xl">35% projected</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
