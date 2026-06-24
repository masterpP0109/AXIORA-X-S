import { Layers, Mail, Globe, MapPin, Send } from 'lucide-react';

interface FooterProps {
  onNavClick: (sectionId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  
  const handleItemClick = (id: string) => {
    onNavClick(id);
  };

  return (
    <footer className="bg-[#0A0A0B] border-t border-white/5 pt-16 pb-12 relative overflow-hidden">
      
      {/* Back glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core Message Highlight */}
        <div className="bg-white/[0.01] border border-white/5 rounded-none p-8 sm:p-10 mb-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-3xl">
            <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase font-semibold">Core Philosophy</span>
            <h4 className="font-serif text-xl sm:text-2xl font-semibold italic text-white/90 mt-2 leading-snug">
              "Whatever challenge your business is facing, AXIORA X helps you find a smarter, simpler, and more effective way forward."
            </h4>
            <p className="text-xs text-white/50 mt-2 font-light">
              Empowering team dynamics, reducing administrative overhead, and building solid structures for long-term growth.
            </p>
          </div>
          
          <button
            onClick={() => handleItemClick('solutions')}
            className="px-10 py-5 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-[#E0E0E0] transition-colors rounded-none cursor-pointer whitespace-nowrap"
          >
            Find Your Way Forward
          </button>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          
          {/* Brand Col (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleItemClick('hero')}>
              <div className="w-8 h-8 bg-white flex items-center justify-center">
                <div className="w-4 h-[2px] bg-black rotate-45 translate-y-[1px]"></div>
                <div className="w-4 h-[2px] bg-black -rotate-45 -translate-y-[1px]"></div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline">
                  <span className="font-display text-lg font-bold tracking-[0.2em] text-white">AXIORA</span>
                  <span className="font-display text-lg font-medium text-white pl-0.5">X</span>
                </div>
                <span className="text-[8px] font-mono tracking-[0.2em] text-white/40 uppercase -mt-0.5">Digital Systems</span>
              </div>
            </div>

            <p className="text-sm text-white/60 leading-relaxed max-w-sm font-light">
              We design, build, and optimize outcome-driven digital systems. Replacing manual operational overhead with smooth automation, transactional database stability, and visual KPI analytical dashboards.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2">
              <span className="text-[10px] font-mono text-white/40">No jargon.</span>
              <span className="text-white/20 text-xs">•</span>
              <span className="text-[10px] font-mono text-white/40">No empty promises.</span>
              <span className="text-white/20 text-xs">•</span>
              <span className="text-[10px] font-mono text-white/40">Strictly solutions.</span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-[10px] font-mono font-bold text-white/50 uppercase tracking-widest">
              Digital Platform Map
            </h5>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => handleItemClick('hero')} className="text-xs text-white/50 hover:text-white transition-colors cursor-pointer font-light">
                  Hero Overview
                </button>
              </li>
              <li>
                <button onClick={() => handleItemClick('solutions')} className="text-xs text-white/50 hover:text-white transition-colors cursor-pointer font-light">
                  Interactive Solution Finder
                </button>
              </li>
              <li>
                <button onClick={() => handleItemClick('services')} className="text-xs text-white/50 hover:text-white transition-colors cursor-pointer font-light">
                  Problem-Solution Services
                </button>
              </li>
              <li>
                <button onClick={() => handleItemClick('methodology')} className="text-xs text-white/50 hover:text-white transition-colors cursor-pointer font-light">
                  The results-driven process
                </button>
              </li>
              <li>
                <button onClick={() => handleItemClick('about')} className="text-xs text-white/50 hover:text-white transition-colors cursor-pointer font-light">
                  Simplicity Axioms
                </button>
              </li>
            </ul>
          </div>

          {/* Connect Details (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="text-[10px] font-mono font-bold text-white/50 uppercase tracking-widest">
              Establish Connections
            </h5>
            
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-xs text-white/60">
                <Mail className="h-4 w-4 text-white/50 flex-shrink-0" />
                <a href="mailto:solutions@axiorax.com" className="hover:text-white transition-colors">
                  solutions@axiorax.com
                </a>
              </li>
              <li className="flex items-center space-x-2 text-xs text-white/60 font-light">
                <Globe className="h-4 w-4 text-white/50 flex-shrink-0" />
                <span>www.axiorax.com</span>
              </li>
              <li className="flex items-center space-x-2 text-xs text-white/60 font-light">
                <MapPin className="h-4 w-4 text-white/50 flex-shrink-0" />
                <span>African Tech Hubs • Global Digital Architects</span>
              </li>
            </ul>

            {/* Micro Newsletter / Contact Trigger */}
            <div className="pt-2">
              <span className="block text-[10px] font-mono text-white/40 uppercase mb-2 font-bold">Request direct call-back:</span>
              <div className="flex max-w-sm">
                <input
                  type="email"
                  placeholder="name@organization.com"
                  className="flex-1 bg-transparent border border-white/10 rounded-none px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-white/30"
                />
                <button
                  onClick={() => handleItemClick('solutions')}
                  className="bg-white hover:bg-[#E0E0E0] text-black px-4 rounded-none text-xs font-bold transition-colors cursor-pointer flex items-center justify-center"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright and Bottom bar */}
        <div className="border-t border-white/5 pt-8 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/40 font-mono">
          <div>
            © {new Date().getFullYear()} AXIORA X Digital Systems Ltd. All Rights Reserved.
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
            <span>Registered TM ®</span>
            <span>•</span>
            <span>Outcome-driven Platforms</span>
            <span>•</span>
            <span>Africa Growth</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
