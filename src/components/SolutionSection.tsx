'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Shield, Database, GitBranch, Brain, ShieldCheck, LayoutDashboard, ArrowRight, ArrowDown } from 'lucide-react';

const steps = [
  { title: 'Government Systems', subtitle: 'Source Data', icon: Building2 },
  { title: 'Secure API Gateway', subtitle: 'Data Entry', icon: Shield },
  { title: 'Data Integration', subtitle: 'Normalization', icon: Database },
  { title: 'Knowledge Graph', subtitle: 'Entity Mapping', icon: GitBranch },
  { title: 'AI Decision Intel', subtitle: 'Analysis', icon: Brain, highlight: true },
  { title: 'Compliance & Risk', subtitle: 'Verification', icon: ShieldCheck },
  { title: 'Gov Dashboard', subtitle: 'Actionable UI', icon: LayoutDashboard },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const }
  }
};

export default function SolutionSection() {
  return (
    <section id="solution" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block uppercase tracking-wider text-xs font-semibold text-royal mb-4">
            PROPOSED SOLUTION
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 font-ibm-plex-sans">
            The AEGIS Decision Intelligence Pipeline
          </h2>
          <p className="text-lg text-gray-text">
            A modular, AI-powered pipeline that transforms fragmented government data into actionable intelligence
          </p>
        </div>

        <div className="overflow-x-auto pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 sm:overflow-x-visible sm:pb-0">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col lg:flex-row items-center justify-between w-full min-w-max lg:min-w-0"
          >
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <motion.div variants={itemVariants} className="relative flex-1 flex flex-col items-center w-full max-w-[250px] lg:max-w-none">
                  <div className={`
                    w-full h-full bg-white rounded-xl p-4 shadow-sm flex flex-col items-center text-center
                    border-2 transition-all duration-300
                    ${step.highlight ? 'border-royal shadow-[0_0_15px_rgba(0,86,210,0.2)]' : 'border-royal/20'}
                  `}>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${step.highlight ? 'bg-royal text-white' : 'bg-royal-light text-royal'}`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-navy text-sm mb-1 leading-tight">{step.title}</h3>
                    <p className="text-xs text-gray-text">{step.subtitle}</p>
                  </div>
                </motion.div>
                
                {index < steps.length - 1 && (
                  <motion.div variants={itemVariants} className="flex-shrink-0 my-4 lg:my-0 lg:mx-2 flex items-center justify-center">
                    <ArrowRight className="hidden lg:block w-5 h-5 text-royal" />
                    <ArrowDown className="block lg:hidden w-5 h-5 text-royal" />
                  </motion.div>
                )}
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
