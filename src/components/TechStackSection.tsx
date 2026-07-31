'use client';

import { motion } from 'framer-motion';
import { Monitor, Server, Cpu, Database } from 'lucide-react';

const techCategories = [
  {
    title: 'Frontend',
    icon: Monitor,
    technologies: ['Next.js', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    icon: Server,
    technologies: ['FastAPI', 'Python', 'Node.js'],
  },
  {
    title: 'AI / Machine Learning',
    icon: Cpu,
    technologies: ['LLMs', 'RAG', 'LangChain', 'Knowledge Graph'],
  },
  {
    title: 'Database',
    icon: Database,
    technologies: ['PostgreSQL', 'Neo4j', 'Redis', 'Qdrant'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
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

export default function TechStackSection() {
  return (
    <section id="technology" className="py-24 section-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="uppercase tracking-wider text-xs font-semibold text-royal mb-4 block">
            TECHNOLOGY STACK
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6 font-ibm-plex-sans">
            Built with Modern, Production-Ready Technologies
          </h2>
          <p className="text-lg text-gray-text">
            Enterprise-grade open-source technologies powering the AEGIS ecosystem
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {techCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-xl border border-gray-border p-6 shadow-sm flex flex-col"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="rounded-lg bg-royal-light p-2 text-royal">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-navy text-lg font-ibm-plex-sans">
                    {category.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {category.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      whileHover={{ scale: 1.05 }}
                      className="bg-gray-bg rounded-full px-4 py-1.5 text-sm text-navy font-medium border border-gray-border/50 cursor-default"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
