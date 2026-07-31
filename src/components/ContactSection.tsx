'use client';

import { motion } from 'framer-motion';
import { Mail, Briefcase, Code, BookOpen, ArrowRight } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-gray-bg relative overflow-hidden section-gray">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <p className="text-xs font-semibold text-royal uppercase tracking-wider mb-3">GET IN TOUCH</p>
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6 font-ibm-plex-sans">
            Partner With Us
          </h2>
          <p className="text-lg text-gray-text">
            Interested in deploying AEGIS for your digital public infrastructure initiatives? We are here to help governments and institutions build trusted, interoperable digital systems.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          {/* Main CTA */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-border flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-royal/10 flex items-center justify-center shrink-0">
                <Mail className="w-8 h-8 text-royal" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-navy mb-2">Contact our Team</h3>
                <p className="text-gray-text text-lg">contact@aegis.io</p>
              </div>
            </div>
            <a
              href="mailto:contact@aegis.io"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-royal text-white rounded-lg font-medium hover:bg-royal-dark transition-colors w-full md:w-auto shadow-md hover:shadow-lg"
            >
              Send Email
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Sub Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-border shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                <Briefcase className="w-6 h-6 text-navy" />
              </div>
              <h4 className="font-semibold text-navy mb-2">Partnerships</h4>
              <p className="text-sm text-gray-text">Government and institutional partnerships</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-gray-border shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                <Code className="w-6 h-6 text-navy" />
              </div>
              <h4 className="font-semibold text-navy mb-2">Technical</h4>
              <p className="text-sm text-gray-text">Architecture and integration support</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-gray-border shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-navy" />
              </div>
              <h4 className="font-semibold text-navy mb-2">Research</h4>
              <p className="text-sm text-gray-text">Academic and policy research collaboration</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
