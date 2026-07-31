'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function TechStack() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const stack = [
    {
      category: 'Frontend',
      icon: (
        <svg className="w-6 h-6 text-royal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      techs: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion']
    },
    {
      category: 'Backend',
      icon: (
        <svg className="w-6 h-6 text-royal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      ),
      techs: ['FastAPI', 'Python', 'Node.js', 'GraphQL']
    },
    {
      category: 'AI / ML',
      icon: (
        <svg className="w-6 h-6 text-royal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      techs: ['LLMs', 'RAG', 'LangChain', 'Knowledge Graph']
    },
    {
      category: 'Database',
      icon: (
        <svg className="w-6 h-6 text-royal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      ),
      techs: ['PostgreSQL', 'Neo4j', 'Redis', 'Qdrant']
    },
    {
      category: 'Mobile',
      icon: (
        <svg className="w-6 h-6 text-royal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      techs: ['React Native', 'Expo', 'Secure Enclave']
    },
    {
      category: 'Infrastructure',
      icon: (
        <svg className="w-6 h-6 text-royal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
      techs: ['Docker', 'Kubernetes', 'API Gateway', 'AWS']
    }
  ];

  return (
    <section id="technology" className="py-24 bg-gray-bg">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={itemVariants}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-navy mb-4">Technology Stack</h2>
          <p className="text-xl text-gray-text max-w-3xl mx-auto">
            Built with modern, production-ready technologies
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {stack.map((group, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-border flex flex-col h-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-royal-light p-2 rounded-lg">
                  {group.icon}
                </div>
                <h3 className="text-xl font-bold text-navy">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2 mt-auto">
                {group.techs.map((tech, tIdx) => (
                  <motion.span 
                    key={tIdx}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gray-bg text-navy text-sm font-medium rounded-full px-4 py-1.5 border border-gray-border/50 shadow-sm cursor-default"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
