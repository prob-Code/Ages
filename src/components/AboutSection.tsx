'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Fingerprint, 
  CreditCard, 
  Package, 
  Plane, 
  Heart, 
  BarChart3, 
  Building2 
} from 'lucide-react';

const DOMAIN_CARDS = [
  {
    title: 'Digital Identity',
    icon: Fingerprint,
    description: 'Aadhaar, Singpass, eID verification and cross-border identity federation'
  },
  {
    title: 'Digital Payments',
    icon: CreditCard,
    description: 'UPI, PayNow, and real-time cross-border payment settlement'
  },
  {
    title: 'Customs',
    icon: Package,
    description: 'Single window integration with Icegate, TradeNet for automated clearance'
  },
  {
    title: 'Immigration',
    icon: Plane,
    description: 'ePassport verification, visa processing, and border management'
  },
  {
    title: 'Healthcare',
    icon: Heart,
    description: 'Health records, pharmaceutical tracking, phytosanitary certificates'
  },
  {
    title: 'Trade',
    icon: BarChart3,
    description: 'Cross-border trade facilitation, CECA compliance, duty optimization'
  },
  {
    title: 'Government Services',
    icon: Building2,
    description: 'Digital governance, policy management, and citizen services'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const }
  }
};

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
          <span className="uppercase tracking-wider text-xs text-royal font-semibold mb-3">
            ABOUT AEGIS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6" style={{ fontFamily: 'var(--font-ibm-plex-sans)' }}>
            An AI Decision Intelligence Layer for Digital Public Infrastructure
          </h2>
          <p className="text-gray-text text-lg leading-relaxed max-w-3xl">
            AEGIS is not another Digital Public Infrastructure platform — it is an AI Decision Intelligence Layer built on top of existing DPI ecosystems. Instead of replacing government systems, AEGIS connects them through standardized APIs and uses multi-agent AI to enable intelligent cross-border collaboration.
          </p>
        </div>

        {/* Domain Cards Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {DOMAIN_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div 
                key={card.title}
                variants={itemVariants}
                className="bg-white rounded-xl border border-gray-border p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full"
              >
                <div className="bg-royal-light w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-royal">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-navy text-lg mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-text flex-grow">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
