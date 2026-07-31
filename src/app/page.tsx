'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import AuthGate from '@/components/AuthGate';
import Hero from '@/components/Hero';
import Ecosystem from '@/components/Ecosystem';
import AegisConnect from '@/components/AegisConnect';
import AIFeatures from '@/components/AIFeatures';
import AppModules from '@/components/AppModules';
import BusinessDashboard from '@/components/BusinessDashboard';
import GovernmentDashboard from '@/components/GovernmentDashboard';
import GlobalTradeSimulator from '@/components/GlobalTradeSimulator';
import ProblemStatement from '@/components/ProblemStatement';
import ArchitecturePipeline from '@/components/ArchitecturePipeline';
import IntelligenceEngine from '@/components/IntelligenceEngine';
import Vision from '@/components/Vision';
import Footer from '@/components/Footer';

export default function Home() {
  const [activeRole, setActiveRole] = useState<'gov' | 'business' | 'overview'>('business');
  const [isAuthGateOpen, setIsAuthGateOpen] = useState(false);
  const [hasLoggedIn, setHasLoggedIn] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar activeRole={activeRole} onOpenRoleGate={() => setIsAuthGateOpen(true)} />
      
      <main className="flex-1 w-full">
        {/* Top of the funnel */}
        <Hero activeRole={activeRole} onOpenRoleGate={() => setIsAuthGateOpen(true)} />
        
        {/* Core problem & solution */}
        <ProblemStatement />
        <Ecosystem />
        
        {/* Features & Modules */}
        <AegisConnect />
        <AIFeatures />
        <AppModules />
        
        {/* Technical Deep Dives */}
        <ArchitecturePipeline />
        <IntelligenceEngine />
        
        {/* Interactive Dashboards depending on role */}
        {activeRole === 'business' && <BusinessDashboard />}
        {activeRole === 'gov' && <GovernmentDashboard />}
        {activeRole === 'overview' && (
          <>
            <BusinessDashboard />
            <div className="h-12 bg-[#F8FAFC]" />
            <GovernmentDashboard />
          </>
        )}
        
        {/* Simulators & Vision */}
        <GlobalTradeSimulator />
        <Vision />
      </main>

      <Footer />

      {/* Role Selection Modal */}
      {isAuthGateOpen && (
        <AuthGate 
          onSelectRole={(role) => {
            setActiveRole(role);
            setIsAuthGateOpen(false);
            // Optional: Scroll to the dashboard automatically
            document.getElementById(role === 'business' ? 'business-dashboard' : 'government')?.scrollIntoView({ behavior: 'smooth' });
          }} 
          currentRole={activeRole}
        />
      )}

      {/* Initial Login Gate */}
      {!hasLoggedIn && (
        <AuthGate 
          onSelectRole={(role) => {
            setActiveRole(role);
            setHasLoggedIn(true);
          }} 
          currentRole={null}
        />
      )}
    </div>
  );
}
