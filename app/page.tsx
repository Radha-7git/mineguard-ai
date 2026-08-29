"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, LayoutDashboard, AlertOctagon, Menu, X, Play } from 'lucide-react';
import { HeroSection } from '../components/landing/HeroSection';
import { ProblemSection } from '../components/landing/ProblemSection';
import { SolutionSection } from '../components/landing/SolutionSection';
import { FeaturesSection } from '../components/landing/FeaturesSection';
import { TechStackSection } from '../components/landing/TechStackSection';
import { MissionTimeline } from '../components/timeline/MissionTimeline';
import { LiveCameraSection } from '../components/camera/LiveCameraSection';
import { Footer } from '../components/landing/Footer';
import { ControlDashboard } from '../components/dashboard/ControlDashboard';
import { EmergencyOverlay } from '../components/emergency/EmergencyOverlay';
import { LoadingScreen } from '../components/ui/LoadingScreen';
import { CustomCursor } from '../components/ui/CustomCursor';
import { GlowButton } from '../components/ui/GlowButton';
import { Badge } from '../components/ui/Badge';

export default function Home() {
  const [viewMode, setViewMode] = useState<'landing' | 'dashboard'>('landing');
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0F172A] text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Boot Loading Screen */}
      <LoadingScreen />

      {/* Futuristic Cursor Glow Follower */}
      <CustomCursor />

      {/* Emergency Mode Fullscreen Red HUD Overlay */}
      <EmergencyOverlay
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
      />

      {/* View Switcher: Full Mission Control Dashboard Mode vs Landing Page */}
      {viewMode === 'dashboard' ? (
        <ControlDashboard
          onExitDashboard={() => setViewMode('landing')}
          onOpenEmergency={() => setIsEmergencyOpen(true)}
        />
      ) : (
        <div className="relative z-10 flex flex-col min-h-screen">
          {/* Landing Sticky Top Header Navbar */}
          <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-4 md:px-8 py-3.5">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              {/* Brand Logo */}
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                <div className="w-9 h-9 rounded-lg bg-cyan-950/90 border border-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(0,229,255,0.4)]">
                  <Shield className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <span className="text-base font-bold font-mono text-white tracking-wide">
                    MineGuard <span className="text-cyan-400">AI</span>
                  </span>
                  <span className="hidden sm:inline-block text-[10px] font-mono text-slate-400 ml-2 border-l border-slate-800 pl-2">
                    RESCUE ROVER CORE
                  </span>
                </div>
              </div>

              {/* Desktop Nav Links */}
              <nav className="hidden lg:flex items-center gap-6 text-xs font-mono text-slate-300 uppercase tracking-wider">
                <button onClick={() => scrollToSection('problems-section')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Hazards
                </button>
                <button onClick={() => scrollToSection('solution-section')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Subsystems
                </button>
                <button onClick={() => scrollToSection('features-section')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Features
                </button>
                <button onClick={() => scrollToSection('camera-section')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Live Vision
                </button>
                <button onClick={() => scrollToSection('timeline-section')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Timeline
                </button>
                <button onClick={() => scrollToSection('tech-stack-section')} className="hover:text-cyan-400 transition-colors cursor-pointer">
                  Tech Stack
                </button>
              </nav>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <GlowButton
                  variant="red"
                  size="sm"
                  icon={<AlertOctagon className="w-4 h-4" />}
                  onClick={() => setIsEmergencyOpen(true)}
                  className="hidden sm:inline-flex"
                >
                  Emergency
                </GlowButton>

                <GlowButton
                  variant="cyan"
                  size="sm"
                  icon={<LayoutDashboard className="w-4 h-4" />}
                  onClick={() => setViewMode('dashboard')}
                >
                  View Dashboard
                </GlowButton>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden p-2 rounded bg-slate-900 border border-slate-800 text-slate-300"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Mobile Nav Dropdown */}
            {mobileMenuOpen && (
              <div className="lg:hidden mt-3 pt-3 border-t border-slate-800 flex flex-col gap-3 font-mono text-xs text-slate-300">
                <button onClick={() => scrollToSection('problems-section')} className="text-left py-1 hover:text-cyan-400">
                  Hazards
                </button>
                <button onClick={() => scrollToSection('solution-section')} className="text-left py-1 hover:text-cyan-400">
                  Subsystems
                </button>
                <button onClick={() => scrollToSection('features-section')} className="text-left py-1 hover:text-cyan-400">
                  Features
                </button>
                <button onClick={() => scrollToSection('camera-section')} className="text-left py-1 hover:text-cyan-400">
                  Live Vision
                </button>
                <button onClick={() => scrollToSection('timeline-section')} className="text-left py-1 hover:text-cyan-400">
                  Timeline
                </button>
                <button onClick={() => scrollToSection('tech-stack-section')} className="text-left py-1 hover:text-cyan-400">
                  Tech Stack
                </button>
              </div>
            )}
          </header>

          {/* Main Landing Sections */}
          <main className="flex-1">
            <HeroSection
              onOpenDashboard={() => setViewMode('dashboard')}
              onExploreFeatures={() => scrollToSection('solution-section')}
            />
            <ProblemSection />
            <SolutionSection />
            <FeaturesSection />
            <LiveCameraSection />
            <MissionTimeline />
            <TechStackSection />
          </main>

          {/* Footer */}
          <Footer />
        </div>
      )}
    </div>
  );
}
