'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Unplug, ClipboardCheck, Clock, BrainCircuit } from 'lucide-react';

const problems = [
  {
    title: 'Fragmented Government Systems',
    icon: Layers,
    description: 'Siloed databases and disconnected platforms prevent unified decision-making across departments and borders',
  },
  {
    title: 'Limited Interoperability',
    icon: Unplug,
    description: 'Incompatible data standards and protocols between countries hinder seamless digital cooperation',
  },
  {
    title: 'Manual Compliance Processes',
    icon: ClipboardCheck,
    description: 'Paper-based verification and manual compliance checks create bottlenecks and increase error rates',
  },
  {
    title: 'Slow Cross-Border Processes',
    icon: Clock,
    description: 'Trade clearances, visa processing, and financial settlements take days instead of minutes',
  },
  {
    title: 'Lack of AI Decision Support',
    icon: BrainCircuit,
    description: 'No intelligent layer to analyze cross-border data patterns, predict risks, and recommend optimal policies',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const }
  }
};

export default function ProblemSection() {
  return (
    <section id="problem" className="py-20 md:py-28 bg-gray-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block uppercase tracking-wider text-xs font-semibold text-royal mb-4">
            THE CHALLENGE
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 font-ibm-plex-sans">
            Why Current Systems Fall Short
          </h2>
          <p className="text-lg text-gray-text">
            Governments and institutions face critical barriers to effective cross-border digital collaboration
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-6"
        >
          {/* Top Row: 3 items */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {problems.slice(0, 3).map((problem, index) => (
              <motion.div key={index} variants={itemVariants} className="bg-white rounded-xl p-6 border border-gray-border shadow-sm flex flex-col h-full">
                <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center mb-6 shrink-0">
                  <problem.icon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="font-semibold text-navy text-lg mb-2">{problem.title}</h3>
                <p className="text-sm text-gray-text leading-relaxed flex-grow">{problem.description}</p>
              </motion.div>
            ))}
          </div>
          
          {/* Bottom Row: 2 items centered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:w-2/3 mx-auto">
            {problems.slice(3, 5).map((problem, index) => (
              <motion.div key={index} variants={itemVariants} className="bg-white rounded-xl p-6 border border-gray-border shadow-sm flex flex-col h-full">
                <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center mb-6 shrink-0">
                  <problem.icon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="font-semibold text-navy text-lg mb-2">{problem.title}</h3>
                <p className="text-sm text-gray-text leading-relaxed flex-grow">{problem.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
