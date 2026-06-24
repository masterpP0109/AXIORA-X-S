import { useState } from 'react';
import { Menu, X, ArrowRight, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  onOpenEstimator: () => void;
  activeSection: string;
}

export default function Header({ onNavClick, onOpenEstimator, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'solutions', label: 'Solution Finder' },
    { id: 'services', label: 'Services' },
    { id: 'methodology', label: 'Our Way' },
    { id: 'about', label: 'Philosophy' },
  ];

  const handleItemClick = (id: string) => {
    onNavClick(id);
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0B]/95 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleItemClick('hero')}>
            {/* Elegant high-contrast X logo block from design */}
            <div className="w-8 h-8 bg-white flex items-center justify-center">
              <div className="w-4 h-[2px] bg-black rotate-45 translate-y-[1px]"></div>
              <div className="w-4 h-[2px] bg-black -rotate-45 -translate-y-[1px]"></div>
            </div>
            
            {/* Wordmark */}
            <div className="flex flex-col">
              <div className="flex items-baseline">
                <span className="font-display text-lg font-bold tracking-[0.2em] uppercase text-white">AXIORA</span>
                <span className="font-display text-lg font-medium tracking-normal text-white pl-0.5">X</span>
              </div>
              <span className="text-[8px] font-mono tracking-[0.2em] text-white/40 uppercase -mt-0.5">Digital Systems</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-10 text-[11px] uppercase tracking-[0.25em] font-medium text-white/50">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`relative py-2 transition-colors duration-200 cursor-pointer ${
                  activeSection === item.id 
                    ? 'text-white' 
                    : 'text-white/50 hover:text-white'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-white"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={onOpenEstimator}
              className="group px-6 py-2 border border-white/10 hover:border-white/30 text-white bg-white/[0.02] text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-none cursor-pointer"
              id="header-estimator-btn"
            >
              <span>Project Planner</span>
            </button>
            <button
              onClick={() => handleItemClick('solutions')}
              className="px-6 py-2 border border-white text-white bg-white/10 hover:bg-white hover:text-black text-xs font-bold uppercase tracking-widest transition-all duration-200 rounded-none cursor-pointer"
              id="header-cta-btn"
            >
              <span>Find a Solution</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-white/70 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
              id="header-mobile-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden border-t border-white/5 bg-[#0A0A0B] px-4 py-6 space-y-4"
          >
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className={`text-left py-2 px-3 text-xs uppercase tracking-wider font-semibold transition-colors ${
                    activeSection === item.id
                      ? 'bg-white/5 text-white border-l border-white'
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-4 border-t border-white/5 flex flex-col space-y-3">
              <button
                onClick={() => {
                  onOpenEstimator();
                  setIsOpen(false);
                }}
                className="w-full py-3 border border-white/10 text-white text-xs font-bold uppercase tracking-widest bg-white/[0.02]"
                id="header-mobile-estimator"
              >
                <span>Project Planner</span>
              </button>
              <button
                onClick={() => handleItemClick('solutions')}
                className="w-full py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-[#E0E0E0]"
                id="header-mobile-cta"
              >
                <span>Find a Solution</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
