'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Building2, Smartphone, Globe, RefreshCw } from 'lucide-react';

const navLinks = [
  { label: 'Home', id: 'hero' },
  { label: 'Pipeline', id: 'architecture-pipeline' },
  { label: 'Trade Simulator', id: 'trade-simulator' },
  { label: 'Global DPI Grid', id: 'dpi-network' },
  { label: 'AEGIS Connect', id: 'aegis-connect' },
  { label: 'Marketplace', id: 'brics-marketplace' },
  { label: 'Dashboard', id: 'government' },
  { label: 'AI Policy', id: 'policy' },
  { label: 'Engine', id: 'intelligence-engine' },
  { label: 'Vision', id: 'vision' }
];

interface NavbarProps {
  activeRole: 'gov' | 'business' | 'overview';
  onOpenRoleGate: () => void;
}

export default function Navbar({ activeRole, onOpenRoleGate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
      
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 100;
      
      let currentSection = 'hero';
      sections.forEach(section => {
        if (section && section.offsetTop <= scrollPosition) {
          currentSection = section.id;
        }
      });
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const easeValue = [0.22, 1, 0.36, 1] as const;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-16 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col cursor-pointer" onClick={() => scrollToSection('hero')}>
          <div className="flex items-center gap-2">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[#0056D2]"
            >
              <path
                d="M12 2L3 6v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V6l-9-4z"
                fill="currentColor"
              />
            </svg>
            <span className="text-xl font-bold text-[#0A2540] leading-none tracking-tight">AEGIS</span>
          </div>
          <span className="text-[10px] text-[#64748B] mt-0.5 ml-8 tracking-wide uppercase font-semibold">AI Decision Intelligence</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-5">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`text-xs font-medium transition-colors hover:text-[#0056D2] ${
                activeSection === link.id ? 'text-[#0056D2] font-semibold' : 'text-[#64748B]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Action: Persona Switcher Badge & Button */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenRoleGate}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0056D2]/10 border border-[#0056D2]/30 text-[#0056D2] hover:bg-[#0056D2]/20 text-xs font-mono font-semibold transition-colors"
          >
            {activeRole === 'gov' ? (
              <Building2 className="w-3.5 h-3.5" />
            ) : activeRole === 'business' ? (
              <Smartphone className="w-3.5 h-3.5" />
            ) : (
              <Globe className="w-3.5 h-3.5" />
            )}
            <span>ROLE: {activeRole.toUpperCase()}</span>
            <RefreshCw className="w-3 h-3 ml-1 opacity-60" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-[#0A2540]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: easeValue }}
            className="absolute top-16 left-0 right-0 bg-white shadow-md border-t border-[#E2E8F0] lg:hidden"
          >
            <div className="flex flex-col px-4 py-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRoleGate();
                }}
                className="my-2 p-2.5 rounded-lg bg-[#0056D2]/10 text-[#0056D2] font-mono text-xs font-bold text-center flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Switch Access Role (Active: {activeRole.toUpperCase()})
              </button>

              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-left py-3 border-b border-[#E2E8F0] text-sm last:border-0 ${
                    activeSection === link.id ? 'text-[#0056D2] font-semibold' : 'text-[#0A2540]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
