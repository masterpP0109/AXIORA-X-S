import { useState, useEffect } from 'react';
import { BRAND_QUOTES } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Quote as QuoteIcon, 
  Compass, 
  TrendingUp, 
  CheckCircle, 
  Map, 
  Activity,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award
} from 'lucide-react';

export default function PhilosophyBento() {
  const [activeQuoteIndex, setActiveQuoteIndex] = useState(0);

  // Automatically cycle quotes every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveQuoteIndex((prev) => (prev + 1) % BRAND_QUOTES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handleNextQuote = () => {
    setActiveQuoteIndex((prev) => (prev + 1) % BRAND_QUOTES.length);
  };

  const handlePrevQuote = () => {
    setActiveQuoteIndex((prev) => (prev - 1 + BRAND_QUOTES.length) % BRAND_QUOTES.length);
  };

  return (
    <section id="about" className="py-24 relative bg-[#0A0A0B] border-b border-white/5">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-none mb-4">
            <Compass className="h-3.5 w-3.5 text-white/60" />
            <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-white/60 uppercase">Brand Philosophy</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-5">
            We don't just build. <br />
            <span className="text-white/30 italic font-serif">We solve and align.</span>
          </h2>
          <p className="text-base text-white/60 font-light max-w-2xl mx-auto">
            Technology is only as good as the problem it solves. Every design choice, integration, and line of code we write is aimed at driving clarity, efficiency, and action.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 items-stretch">
          
          {/* Card 1: Our Positioning Promise (Large - Span 4 Cols) */}
          <div className="md:col-span-4 bg-white/[0.01] border border-white/5 rounded-none p-6 sm:p-8 flex flex-col justify-between hover:border-white/15 transition-all duration-300 relative overflow-hidden">
            <div>
              <div className="flex items-center space-x-2 text-white/50 text-[10px] font-mono mb-4 uppercase tracking-widest font-bold">
                <ShieldCheck className="h-4 w-4 text-white/60" />
                <span>Our Unifying Promise</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-4">
                Sits at the intersection of Strategy, Technology, and Results.
              </h3>
              <p className="text-white/65 leading-relaxed max-w-2xl text-base font-light">
                AXIORA X is not a simple website agency. We are a digital systems and growth partner. We design, build, and continuously refine platforms that attract clients, simplify operations, and provide visual, real-time metrics so you can manage with total clarity.
              </p>
            </div>
            
            <div className="mt-8 border-t border-white/5 pt-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between text-xs text-white/40 font-mono">
              <span className="text-white/80 font-serif italic">
                "We don't sell pages. We create systems that grow organizations."
              </span>
              <span className="text-[10px] tracking-widest uppercase font-bold text-white/30">Based in Africa • Impacting Globally</span>
            </div>
          </div>

          {/* Card 2: Interactive Quotes Box (Medium - Span 2 Cols) */}
          <div className="md:col-span-2 bg-[#0A0A0B] border border-white/15 rounded-none p-6 sm:p-8 flex flex-col justify-between hover:border-white/20 transition-all duration-300 relative">
            <div className="absolute top-4 right-4 text-white/[0.03]">
              <QuoteIcon className="h-16 w-16 stroke-[1]" />
            </div>

            <div>
              <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase font-bold">Brand Axioms</span>
              <h4 className="font-display text-[10px] font-bold text-white/50 uppercase tracking-widest mt-1 mb-6">
                On Simplicity
              </h4>
              
              <div className="h-32 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeQuoteIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-lg font-serif font-light text-white italic leading-snug tracking-tight">
                      "{BRAND_QUOTES[activeQuoteIndex].text}"
                    </p>
                    <span className="block text-[10px] font-mono text-white/50 mt-4 not-italic uppercase tracking-widest">
                      — {BRAND_QUOTES[activeQuoteIndex].author}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-6">
              <span className="text-xs font-mono text-white/40">
                {String(activeQuoteIndex + 1).padStart(2, '0')} / {String(BRAND_QUOTES.length).padStart(2, '0')}
              </span>
              <div className="flex space-x-2">
                <button
                  onClick={handlePrevQuote}
                  className="p-1.5 bg-transparent border border-white/10 text-white/50 hover:border-white/30 hover:text-white transition-colors rounded-none cursor-pointer"
                  aria-label="Previous quote"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={handleNextQuote}
                  className="p-1.5 bg-transparent border border-white/10 text-white/50 hover:border-white/30 hover:text-white transition-colors rounded-none cursor-pointer"
                  aria-label="Next quote"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Card 3: Philosophy Pillar - Web Purpose (Span 2 Cols) */}
          <div className="md:col-span-2 bg-white/[0.01] border border-white/5 rounded-none p-6 hover:border-white/15 transition-all duration-300 flex flex-col justify-between">
            <div className="p-2 bg-white/[0.03] border border-white/10 text-white rounded-none w-fit mb-5">
              <TrendingUp className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold text-white mb-2">Web Philosophy</h4>
              <p className="text-sm text-white/60 leading-relaxed font-light">
                A website should not exist just to look pretty. It must guide visitors towards action, establish credibility in seconds, and capture every potential conversion opportunity automatically.
              </p>
            </div>
            <div className="mt-5 text-xs font-mono text-white/50 font-bold border-t border-white/5 pt-4 uppercase tracking-widest">
              🎯 Purpose: Conversion First
            </div>
          </div>

          {/* Card 4: Philosophy Pillar - Admin Friction (Span 2 Cols) */}
          <div className="md:col-span-2 bg-white/[0.01] border border-white/5 rounded-none p-6 hover:border-white/15 transition-all duration-300 flex flex-col justify-between">
            <div className="p-2 bg-white/[0.03] border border-white/10 text-white rounded-none w-fit mb-5">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold text-white mb-2">Educational Vision</h4>
              <p className="text-sm text-white/60 leading-relaxed font-light">
                A school administration platform should not only store records. It must make operations simpler, enrollment painless, communication direct, and fee workflows entirely automated.
              </p>
            </div>
            <div className="mt-5 text-xs font-mono text-white/50 font-bold border-t border-white/5 pt-4 uppercase tracking-widest">
              ⚡ Goal: Frictionless Management
            </div>
          </div>

          {/* Card 5: Philosophy Pillar - Systems Friction (Span 2 Cols) */}
          <div className="md:col-span-2 bg-white/[0.01] border border-white/5 rounded-none p-6 hover:border-white/15 transition-all duration-300 flex flex-col justify-between">
            <div className="p-2 bg-white/[0.03] border border-white/10 text-white rounded-none w-fit mb-5">
              <Award className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-display text-lg font-semibold text-white mb-2">Operational Integrity</h4>
              <p className="text-sm text-white/60 leading-relaxed font-light">
                A digital platform should not only work; it must actively improve your team's speed, automate repetitive administrative tasks, and empower leaders with visual analytics.
              </p>
            </div>
            <div className="mt-5 text-xs font-mono text-white/50 font-bold border-t border-white/5 pt-4 uppercase tracking-widest">
              ⚙️ Outcome: Strategic Efficiency
            </div>
          </div>

          {/* Card 6: African Growth (Span 6 Cols / Large Full Width Footer of Bento) */}
          <div className="md:col-span-6 bg-white/[0.01] border border-white/5 rounded-none p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-white/15 transition-all duration-300">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white flex-shrink-0">
                <Map className="h-5 w-5" />
              </div>
              <div>
                <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase font-bold">Vision for the continent</span>
                <h4 className="font-display text-base font-semibold text-white mt-0.5">
                  Designed to scale African organizations into global market players.
                </h4>
                <p className="text-xs text-white/50 mt-1 font-light">
                  We turn ideas, local school systems, and non-profit ledgers into secure, high-impact practical systems.
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 flex-shrink-0">
              <span className="text-xs px-3 py-1.5 rounded-none bg-white/[0.03] border border-white/10 text-white/60 font-mono">No Buzzwords</span>
              <span className="text-xs px-3 py-1.5 rounded-none bg-white/[0.03] border border-white/10 text-white/60 font-mono">Strictly Solutions</span>
              <span className="text-xs px-3 py-1.5 rounded-none bg-white/[0.03] border border-white/10 text-white/60 font-mono">Empower Teams</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
