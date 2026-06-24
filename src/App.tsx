import { useState, useEffect, useRef } from 'react';
import { Sector } from './types';
import Header from './components/Header';
import SolutionFinder from './components/SolutionFinder';
import ServicesSection from './components/ServicesSection';
import MethodologySection from './components/MethodologySection';
import PhilosophyBento from './components/PhilosophyBento';
import ProjectEstimator from './components/ProjectEstimator';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Layers, 
  Cpu, 
  Network, 
  LineChart, 
  CheckCircle2, 
  Sparkles,
  Zap,
  X,
  History
} from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  
  // States to pass config from Solution Finder or Services directly to the Estimator
  const [plannerSector, setPlannerSector] = useState<Sector>('business');
  const [plannerSystemName, setPlannerSystemName] = useState('');
  const [plannerFeatures, setPlannerFeatures] = useState<string[]>([]);
  
  // Track past proposals count for indicator badge
  const [proposalCount, setProposalCount] = useState(0);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [localProposals, setLocalProposals] = useState<any[]>([]);

  const estimatorRef = useRef<HTMLDivElement>(null);

  // Sync proposal history count
  useEffect(() => {
    const fetchProposals = () => {
      const existing = localStorage.getItem('axiorax_proposals');
      if (existing) {
        const parsed = JSON.parse(existing);
        setLocalProposals(parsed);
        setProposalCount(parsed.length);
      }
    };
    fetchProposals();
    // Set up small interval to keep count synced if they compile and submit
    const interval = setInterval(fetchProposals, 2000);
    return () => clearInterval(interval);
  }, []);

  // Simple intersection observer to update active nav section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'solutions', 'services', 'methodology', 'about'];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Prefill planner and open modal / scroll
  const handleSelectSystemForProject = (sector: Sector, systemName: string, selectedFeatures: string[]) => {
    setPlannerSector(sector);
    setPlannerSystemName(systemName);
    setPlannerFeatures(selectedFeatures);
    setIsEstimatorOpen(true);
    
    // Smooth scroll down to the bottom project estimator container if modal is not floating
    setTimeout(() => {
      if (estimatorRef.current) {
        estimatorRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  // Trigger from services category
  const handleSelectService = (serviceCategoryName: string) => {
    let chosenSector: Sector = 'business';
    let chosenSystem = 'Custom Digital System';
    
    if (serviceCategoryName.includes('Web')) {
      chosenSystem = 'Conversion Acquisition Engine';
    } else if (serviceCategoryName.includes('Software')) {
      chosenSystem = 'Operational Sync Hub';
    } else if (serviceCategoryName.includes('Automation')) {
      chosenSystem = 'Intelligent Automation Connector';
    }

    handleSelectSystemForProject(chosenSector, chosenSystem, []);
  };

  const handleClearHistory = () => {
    localStorage.removeItem('axiorax_proposals');
    setLocalProposals([]);
    setProposalCount(0);
    setShowHistoryModal(false);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F9F9F9] flex flex-col font-sans selection:bg-[#E0E0E0] selection:text-black">
      
      {/* Premium Header */}
      <Header 
        onNavClick={handleNavClick} 
        onOpenEstimator={() => setIsEstimatorOpen(true)} 
        activeSection={activeSection} 
      />

      {/* Floating proposal count / history trigger */}
      {proposalCount > 0 && (
        <div className="fixed bottom-6 right-6 z-40">
          <button
            onClick={() => setShowHistoryModal(true)}
            className="flex items-center space-x-2 bg-white text-black hover:bg-[#E0E0E0] px-5 py-3 rounded-none shadow-xl border border-white active:scale-95 transition-all cursor-pointer font-bold text-xs uppercase tracking-widest"
          >
            <History className="h-4 w-4" />
            <span>My Blueprints ({proposalCount})</span>
          </button>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-grow">

        {/* 1. HERO SECTION */}
        <section id="hero" className="relative pt-16 pb-24 overflow-hidden border-b border-white/5">
          
          {/* Decorative subtle ambient white background glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-white/[0.01] rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Content Column */}
              <div className="lg:col-span-8 flex flex-col justify-center">
                
                {/* Visual Label Indicator */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-12 h-[1px] bg-white/20"></span>
                  <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 font-bold">
                    Solution-First Intelligence
                  </span>
                </div>

                {/* Mega Headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-4xl sm:text-6xl md:text-[80px] leading-[0.95] font-semibold tracking-tighter mb-8 text-white"
                >
                  Complex problems.<br />
                  <span className="text-white/30 italic font-serif">
                    Simple solutions.
                  </span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-lg sm:text-xl text-white/60 leading-relaxed max-w-2xl mb-10 font-light"
                >
                  AXIORA X helps businesses streamline operations, improve efficiency, and unlock growth through technology designed to solve problems—not create new ones. We simplify operational friction by building highly automated, custom digital systems.
                </motion.p>

                {/* CTA Action Block */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 mb-12"
                >
                  <button
                    onClick={() => handleNavClick('solutions')}
                    className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-[#E0E0E0] transition-colors duration-200 cursor-pointer"
                  >
                    Start Your Project
                  </button>
                  
                  <button
                    onClick={() => {
                      setIsEstimatorOpen(true);
                      setTimeout(() => {
                        estimatorRef.current?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                    className="text-white border-b border-white/30 pb-1 font-bold uppercase tracking-widest text-xs hover:border-white transition-all duration-200 self-start sm:self-auto cursor-pointer"
                  >
                    View Solutions
                  </button>
                </motion.div>
              </div>

              {/* Right Decorative Column (Inspired by Design Quote block) */}
              <div className="lg:col-span-4 hidden lg:flex flex-col gap-12 pl-6">
                <div className="p-8 border border-white/5 bg-white/[0.02] backdrop-blur-sm">
                  <div className="text-[10px] uppercase tracking-widest text-white/30 mb-4">The Philosophy</div>
                  <p className="text-xl font-serif italic text-white/95 leading-snug mb-2">
                    "Simplicity is not the absence of complexity. It is the mastery of it."
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-baseline gap-4">
                    <span className="text-3xl font-bold text-white/10 font-display">01</span>
                    <div className="h-[1px] flex-1 bg-white/5"></div>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-3xl font-bold text-white font-display">02</span>
                    <div className="h-[1px] flex-1 bg-white/20"></div>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-3xl font-bold text-white/10 font-display">03</span>
                    <div className="h-[1px] flex-1 bg-white/5"></div>
                  </div>
                </div>
              </div>

            </div>

            {/* High-Contrast Interactive Trust Indicators / Metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="border-t border-white/5 pt-12 mt-12"
            >
              <p className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] mb-6">
                Architectural Transformations:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/[0.01] border border-white/5 p-6 rounded-none flex flex-col justify-center">
                  <span className="text-3xl font-display font-semibold text-white tracking-tight">
                    15+ Hrs
                  </span>
                  <span className="text-[10px] text-white/50 uppercase tracking-wider font-mono mt-2">
                    Weekly Saved / Staff
                  </span>
                </div>

                <div className="bg-white/[0.01] border border-white/5 p-6 rounded-none flex flex-col justify-center">
                  <span className="text-3xl font-display font-semibold text-white tracking-tight">
                    +45%
                  </span>
                  <span className="text-[10px] text-white/50 uppercase tracking-wider font-mono mt-2">
                    Conversion Rate
                  </span>
                </div>

                <div className="bg-white/[0.01] border border-white/5 p-6 rounded-none flex flex-col justify-center">
                  <span className="text-3xl font-display font-semibold text-white tracking-tight">
                    100%
                  </span>
                  <span className="text-[10px] text-white/50 uppercase tracking-wider font-mono mt-2">
                    Ledger Sync accuracy
                  </span>
                </div>

                <div className="bg-white/[0.01] border border-white/5 p-6 rounded-none flex flex-col justify-center">
                  <span className="text-3xl font-display font-semibold text-white tracking-tight">
                    -75%
                  </span>
                  <span className="text-[10px] text-white/50 uppercase tracking-wider font-mono mt-2">
                    Admin Overhead
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* 2. INTERACTIVE PROBLEM SOLVER */}
        <SolutionFinder onSelectSystemForProject={handleSelectSystemForProject} />

        {/* 3. SERVICES SECTION */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* 4. METHODOLOGY CYCLE */}
        <MethodologySection />

        {/* 5. ABOUT & PHILOSOPHY BENTO */}
        <PhilosophyBento />

        {/* 6. STATIC / OPEN ESTIMATOR CONTAINER */}
        <section id="project-planner" ref={estimatorRef} className="py-24 bg-[#0A0A0B] border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 font-bold">
                  Let's design your way forward
                </span>
                <h3 className="font-display text-2xl sm:text-4xl font-bold text-white mt-2">
                  Ready to eliminate your bottlenecks?
                </h3>
                <p className="text-sm text-white/60 mt-2 max-w-2xl mx-auto font-light">
                  Use our interactive project builder to select features, choose your sector, and instantly compile a customized AXIORA X Solution Blueprint.
                </p>
              </div>

              {/* Interactive Estimator Core */}
              <ProjectEstimator 
                initialSector={plannerSector} 
                initialSystemName={plannerSystemName} 
                initialFeatures={plannerFeatures} 
              />
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <Footer onNavClick={handleNavClick} />

      {/* BLUEPRINT HISTORY MODAL */}
      <AnimatePresence>
        {showHistoryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistoryModal(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            
            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl bg-[#0A0A0B] border border-white/10 p-6 sm:p-8 overflow-hidden shadow-2xl z-10 max-h-[85vh] flex flex-col justify-between rounded-none"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                  <div className="flex items-center space-x-2">
                    <History className="h-5 w-5 text-white" />
                    <h4 className="font-display text-lg font-bold text-white">Your Compiled Solution Blueprints</h4>
                  </div>
                  <button 
                    onClick={() => setShowHistoryModal(false)}
                    className="text-white/50 hover:text-white p-1 rounded-none hover:bg-white/5 cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* List Container */}
                <div className="space-y-4 overflow-y-auto max-h-[50vh] pr-2">
                  {localProposals.map((proposal, index) => (
                    <div key={index} className="bg-white/[0.01] border border-white/5 p-5 relative rounded-none">
                      <div className="absolute top-4 right-4 text-[9px] font-mono text-white/30">
                        {proposal.id} • {proposal.timestamp}
                      </div>

                      <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block capitalize">
                        {proposal.sector} Sector • {proposal.estimatedTimeline} Est
                      </span>
                      <h5 className="font-display text-base font-semibold text-white mt-1">
                        {proposal.primaryGoal}
                      </h5>
                      <span className="text-xs text-white/50 block mt-0.5">
                        Prepared for {proposal.organizationName}
                      </span>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {proposal.features.map((f: string, fI: number) => (
                          <span key={fI} className="text-[9px] bg-[#0A0A0B] border border-white/10 text-white/70 px-2 py-0.5 font-mono">
                            {f}
                          </span>
                        ))}
                      </div>

                      {proposal.message && (
                        <p className="text-xs text-white/50 italic bg-white/[0.01] p-3 border border-white/5 mt-3">
                          "{proposal.message}"
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Action row */}
              <div className="border-t border-white/10 pt-5 mt-6 flex items-center justify-between">
                <button
                  onClick={handleClearHistory}
                  className="px-4 py-2 text-rose-400 hover:bg-rose-500/5 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Clear History
                </button>
                
                <button
                  onClick={() => setShowHistoryModal(false)}
                  className="px-6 py-2.5 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-[#E0E0E0] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
