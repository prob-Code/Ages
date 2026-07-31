'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const layers = [
  {
    id: 'presentation',
    name: 'Presentation Layer',
    items: [
      { name: 'Government Dashboard', desc: 'Centralized admin interface' },
      { name: 'Business Portal', desc: 'Self-service portal for enterprises' },
      { name: 'Mobile App', desc: 'Citizen-facing application' },
      { name: 'Public API', desc: 'Open developer APIs' },
    ],
  },
  {
    id: 'gateway',
    name: 'API Gateway & Security',
    items: [
      { name: 'Authentication', desc: 'OIDC / SAML 2.0' },
      { name: 'Rate Limiting', desc: 'Traffic control' },
      { name: 'mTLS', desc: 'Mutual TLS' },
      { name: 'Audit Logging', desc: 'Immutable action logs' },
    ],
  },
  {
    id: 'service',
    name: 'Service Layer',
    items: [
      { name: 'Identity Service', desc: 'Digital ID verification' },
      { name: 'Trade Service', desc: 'Cross-border trade workflows' },
      { name: 'Compliance Service', desc: 'Regulatory checks' },
      { name: 'Analytics Service', desc: 'Real-time metrics' },
    ],
  },
  {
    id: 'ai',
    name: 'AI Engine',
    highlight: true,
    items: [
      { name: 'Multi-Agent Orchestrator', desc: 'Workflow execution' },
      { name: 'Knowledge Graph', desc: 'Semantic relationships' },
      { name: 'RAG Pipeline', desc: 'Retrieval Augmented Generation' },
      { name: 'Policy Simulator', desc: 'What-if scenarios' },
    ],
  },
  {
    id: 'data',
    name: 'Data Layer',
    items: [
      { name: 'PostgreSQL', desc: 'Relational store' },
      { name: 'Neo4j', desc: 'Graph database' },
      { name: 'Redis', desc: 'High-speed cache' },
      { name: 'Qdrant', desc: 'Vector search' },
    ],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 24 } },
};

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 bg-gray-bg relative overflow-hidden section-gray">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-xs font-semibold text-royal uppercase tracking-wider mb-3">SYSTEM ARCHITECTURE</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6 font-ibm-plex-sans">
            Enterprise Architecture Overview
          </h2>
          <p className="text-lg text-gray-text">
            A layered, modular architecture designed for sovereign deployment and cross-border interoperability
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-5xl mx-auto flex flex-col items-center"
        >
          {layers.map((layer, index) => (
            <motion.div key={layer.id} variants={itemVariants} className="w-full relative flex flex-col items-center">
              <div
                className={`w-full border-l-4 rounded-r-xl border-royal p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6 shadow-sm ${
                  layer.highlight ? 'bg-royal/5 border-royal' : 'bg-white'
                }`}
              >
                <div className="md:w-1/4 shrink-0">
                  <h3 className={`text-lg font-semibold ${layer.highlight ? 'text-royal' : 'text-navy'}`}>
                    {layer.name}
                  </h3>
                </div>
                <div className="flex-1 flex flex-wrap gap-3">
                  {layer.items.map((item) => (
                    <div
                      key={item.name}
                      title={item.desc}
                      className={`px-4 py-2 rounded-lg text-sm font-medium border ${
                        layer.highlight
                          ? 'bg-white border-royal/20 text-royal-dark shadow-sm'
                          : 'bg-gray-bg border-gray-border text-gray-text'
                      } hover:shadow-md transition-shadow cursor-help`}
                    >
                      {item.name}
                    </div>
                  ))}
                </div>
              </div>

              {/* Arrow down to next layer */}
              {index < layers.length - 1 && (
                <div className="py-2 text-gray-400">
                  <ArrowDown className="w-5 h-5" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
