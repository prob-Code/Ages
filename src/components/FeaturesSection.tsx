'use client';

import { motion } from 'framer-motion';
import { 
  Brain, 
  GitBranch, 
  Eye, 
  Globe, 
  FlaskConical, 
  ShieldAlert, 
  LayoutDashboard, 
  Lock, 
  Users 
} from 'lucide-react';

const features = [
  {
    title: 'AI Decision Intelligence',
    description: 'Multi-agent AI system that analyzes cross-border data to provide actionable governance insights and policy recommendations',
    icon: Brain,
  },
  {
    title: 'Knowledge Graph',
    description: 'Unified semantic layer connecting entities across identity, trade, customs, and financial networks',
    icon: GitBranch,
  },
  {
    title: 'Explainable AI',
    description: 'Transparent AI reasoning with full audit trails, ensuring every decision can be understood and verified by officials',
    icon: Eye,
  },
  {
    title: 'Cross-border Interoperability',
    description: 'Standards-based protocol adapters enabling seamless data exchange between sovereign DPI systems',
    icon: Globe,
  },
  {
    title: 'Policy Simulation',
    description: 'Digital twin environment for testing policy impacts before implementation across connected corridors',
    icon: FlaskConical,
  },
  {
    title: 'Risk Prediction',
    description: 'Proactive risk scoring using ML models trained on trade patterns, compliance data, and geopolitical signals',
    icon: ShieldAlert,
  },
  {
    title: 'Government Dashboard',
    description: 'Real-time operational command center with KPIs, alerts, and AI-powered briefings for decision-makers',
    icon: LayoutDashboard,
  },
  {
    title: 'Secure API Integration',
    description: 'Zero-trust API gateway with mutual TLS, OAuth 2.0, and granular access controls for sovereign data',
    icon: Lock,
  },
  {
    title: 'Human-in-the-Loop AI',
    description: 'AI recommendations always require human approval for critical decisions, maintaining democratic oversight',
    icon: Users,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
    }
  },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 section-gray">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="uppercase tracking-wider text-xs font-semibold text-royal mb-4 block">
            CORE CAPABILITIES
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6 font-ibm-plex-sans">
            Intelligent Features for Digital Governance
          </h2>
          <p className="text-lg text-gray-text">
            Purpose-built capabilities for trusted cross-border digital public infrastructure
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl border border-gray-border p-6 shadow-sm hover:shadow-md hover:-translate-y-[2px] transform transition duration-300"
              >
                <div className="inline-flex items-center justify-center rounded-lg bg-royal-light p-3 mb-5 text-royal">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-navy text-lg mb-2 font-ibm-plex-sans">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-text leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
