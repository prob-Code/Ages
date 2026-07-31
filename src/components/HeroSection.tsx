'use client';

import React from 'react';
import { motion } from 'framer-motion';

const DPI_PILLARS = [
  'Digital Identity',
  'Digital Payments',
  'Customs',
  'Immigration',
  'Healthcare',
  'Trade',
  'Government Services',
  'Policy'
];

export default function HeroSection() {
  return (
    <section 
      id="hero" 
      className="relative min-h-[90vh] pt-24 flex items-center justify-center bg-[#F8FAFC] overflow-hidden"
    >
      {/* Background Dot Grid */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#0056D2 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          opacity: 0.06
        }}
        aria-hidden="true"
      />
      
      {/* Background Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-royal/10 rounded-full blur-[100px] z-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center max-w-5xl w-full"
        >
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-royal/10 text-royal text-sm font-semibold mb-8">
            AI Decision Intelligence Operating System
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy max-w-4xl tracking-tight leading-tight mb-6" style={{ fontFamily: 'var(--font-ibm-plex-sans)' }}>
            Building Trusted AI for Global Digital Public Infrastructure
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-text max-w-3xl mb-10 leading-relaxed">
            AEGIS is an AI Decision Intelligence Operating System that enables secure, intelligent, and interoperable collaboration across Digital Public Infrastructure ecosystems.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-16">
            <button 
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-royal text-white rounded-xl px-8 py-4 font-semibold shadow-lg hover:bg-royal-dark transition-colors w-full sm:w-auto"
            >
              Explore Platform
            </button>
            <button 
              onClick={() => document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white border border-gray-border text-navy rounded-xl px-8 py-4 font-semibold hover:bg-gray-bg transition-colors w-full sm:w-auto shadow-sm"
            >
              View Architecture
            </button>
          </div>

          {/* DPI Pillars Row */}
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl">
            {DPI_PILLARS.map((pillar) => (
              <div 
                key={pillar}
                className="bg-white border border-gray-border px-4 py-2 rounded-lg text-sm font-medium text-navy shadow-sm"
              >
                {pillar}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
