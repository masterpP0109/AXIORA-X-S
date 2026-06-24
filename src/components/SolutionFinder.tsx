import { useState } from 'react';
import { SECTOR_Blueprints } from '../data';
import { Sector, PainPoint } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  GraduationCap, 
  Heart, 
  AlertCircle, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Sparkles,
  RefreshCw,
  LineChart,
  GitFork
} from 'lucide-react';

interface SolutionFinderProps {
  onSelectSystemForProject: (sector: Sector, systemName: string, selectedFeatures: string[]) => void;
}

export default function SolutionFinder({ onSelectSystemForProject }: SolutionFinderProps) {
  const [selectedSector, setSelectedSector] = useState<Sector>('business');
  const sectorData = SECTOR_Blueprints[selectedSector];
  const [selectedPointId, setSelectedPointId] = useState<string>(sectorData.painPoints[0].id);

  // If sector changes, reset the active pain point to the first one of the new sector
  const handleSectorChange = (sector: Sector) => {
    setSelectedSector(sector);
    setSelectedPointId(SECTOR_Blueprints[sector].painPoints[0].id);
  };

  const activePoint = sectorData.painPoints.find(p => p.id === selectedPointId) || sectorData.painPoints[0];

  const sectorIcons = {
    business: <Briefcase className="h-4 w-4" />,
    school: <GraduationCap className="h-4 w-4" />,
    ngo: <Heart className="h-4 w-4" />
  };

  return (
    <section id="solutions" className="py-24 relative overflow-hidden border-b border-white/5 bg-[#0A0A0B]">
      {/* Muted background blur */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-white/[0.01] rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-none mb-4">
            <Sparkles className="h-3.5 w-3.5 text-white/60" />
            <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-white/60 uppercase">Interactive Solution Engine</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-5">
            Identify your bottleneck.<br />
            <span className="text-white/30 italic font-serif">Discover the way forward.</span>
          </h2>
          <p className="text-base text-white/60 font-light max-w-2xl mx-auto">
            Tell us who you serve, select your deepest challenge, and see the exact outcome-driven system we design to solve it.
          </p>
        </div>

        {/* Sector Nav Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(Object.keys(SECTOR_Blueprints) as Sector[]).map((sector) => (
            <button
              key={sector}
              onClick={() => handleSectorChange(sector)}
              className={`flex items-center space-x-3 px-6 py-3.5 border text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-none cursor-pointer ${
                selectedSector === sector
                  ? 'bg-white text-black border-white'
                  : 'bg-transparent border-white/10 text-white/50 hover:border-white/30 hover:text-white'
              }`}
            >
              <span>{sectorIcons[sector]}</span>
              <span>{SECTOR_Blueprints[sector].name}</span>
            </button>
          ))}
        </div>

        {/* Sector Subtitle Pitch */}
        <div className="text-center max-w-2xl mx-auto mb-12 -mt-4">
          <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">
            {sectorData.description}
          </p>
          <p className="text-lg font-serif italic text-white/90 mt-2">
            "{sectorData.oneLiner}"
          </p>
        </div>

        {/* Main Solution Finder Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Sidebar: Pain Points */}
          <div className="lg:col-span-4 flex flex-col space-y-3 justify-start">
            <div className="text-[9px] font-mono font-bold text-white/40 uppercase tracking-widest pl-2 mb-1">
              Select Your Challenge:
            </div>
            {sectorData.painPoints.map((point) => (
              <button
                key={point.id}
                onClick={() => setSelectedPointId(point.id)}
                className={`w-full text-left p-5 border transition-all duration-300 rounded-none cursor-pointer flex items-start space-x-4 ${
                  selectedPointId === point.id
                    ? 'bg-white/[0.02] border-white/30'
                    : 'bg-transparent border-white/5 hover:border-white/15'
                }`}
              >
                <div className={`mt-0.5 p-2 rounded-none flex-shrink-0 ${
                  selectedPointId === point.id ? 'bg-white/10 text-white' : 'bg-white/[0.02] text-white/40'
                }`}>
                  <AlertCircle className="h-4 w-4" />
                </div>
                <div>
                  <h3 className={`text-sm font-semibold tracking-wide transition-colors ${
                    selectedPointId === point.id ? 'text-white font-medium' : 'text-white/70'
                  }`}>
                    {point.label}
                  </h3>
                  <p className="text-xs text-white/50 mt-1 line-clamp-2 font-light">
                    {point.problem}
                  </p>
                </div>
              </button>
            ))}
            
            <div className="bg-white/[0.01] border border-white/5 rounded-none p-5 mt-4">
              <p className="text-xs text-white/50 leading-relaxed font-mono">
                💡 <span className="text-white font-semibold">Brand Promise:</span> Whatever challenge your business is facing, AXIORA X helps you find a smarter, simpler, and more effective way forward.
              </p>
            </div>
          </div>

          {/* Main Visualizer Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePoint.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-white/[0.01] border border-white/5 rounded-none p-6 sm:p-8 flex flex-col justify-between h-full shadow-xl relative overflow-hidden"
              >
                
                {/* Top Section: System Header */}
                <div className="border-b border-white/5 pb-6 mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono font-semibold text-white/70 uppercase tracking-widest bg-white/[0.05] px-3 py-1 rounded-none border border-white/10">
                        {activePoint.systemName}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white mt-3">
                        {activePoint.solutionTitle}
                      </h3>
                    </div>
                    
                    {/* Glowing Outcome Metric Card */}
                    <div className="bg-[#0A0A0B] border border-white/10 px-5 py-4 rounded-none shadow-lg flex flex-col items-center justify-center text-center max-w-[240px] sm:self-center">
                      <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase">Measurable Outcome</span>
                      <span className="text-base sm:text-lg font-semibold text-white mt-1 font-mono">
                        {activePoint.metric}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Middle Grid: Problem & Solution Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  
                  {/* Problem Block */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-white/80">
                      <AlertCircle className="h-4.5 w-4.5" />
                      <h4 className="text-[10px] font-bold tracking-widest uppercase font-mono">The Operational Problem</h4>
                    </div>
                    <div className="bg-white/[0.01] border border-white/5 rounded-none p-5">
                      <p className="text-sm text-white/70 leading-relaxed font-light">
                        {activePoint.problem}
                      </p>
                      <p className="text-xs text-white/40 mt-3 font-mono uppercase tracking-wider">
                        ❌ Status: leads to overhead and friction.
                      </p>
                    </div>
                  </div>

                  {/* Solution Block */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-white">
                      <Cpu className="h-4.5 w-4.5" />
                      <h4 className="text-[10px] font-bold tracking-widest uppercase font-mono">The AXIORA X Solution</h4>
                    </div>
                    <div className="bg-white/[0.01] border border-white/5 rounded-none p-5">
                      <p className="text-sm text-white/70 leading-relaxed font-light">
                        {activePoint.solutionDesc}
                      </p>
                      <p className="text-xs text-white mt-3 font-mono uppercase tracking-wider flex items-center space-x-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                        <span>Outcome: {activePoint.outcome}</span>
                      </p>
                    </div>
                  </div>

                </div>

                {/* Animated Pipeline Simulation */}
                <div className="bg-black border border-white/5 rounded-none p-5 mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <GitFork className="h-4 w-4 text-white/60" />
                      <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest">System Data Flow & Architecture</span>
                    </div>
                    <span className="text-[9px] font-mono text-white/40 flex items-center space-x-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                      <span>Operational Engine: Active</span>
                    </span>
                  </div>

                  {/* Simulation nodes visual */}
                  <div className="flex items-center justify-between relative h-12 max-w-md mx-auto px-2">
                    {/* Flow Line */}
                    <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/5 -translate-y-1/2 z-0 overflow-hidden">
                      <div className="h-full w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" style={{ animationDuration: '2.5s' }} />
                    </div>

                    <div className="relative z-10 flex flex-col items-center">
                      <div className="h-8 w-8 rounded-none bg-[#0A0A0B] border border-white/10 flex items-center justify-center text-[9px] font-mono text-white/60 shadow-lg">
                        RAW
                      </div>
                      <span className="text-[8px] text-white/40 font-mono mt-1">Input Data</span>
                    </div>

                    <div className="relative z-10 flex flex-col items-center">
                      <div className="h-9 w-9 rounded-none bg-[#0A0A0B] border border-white/20 flex items-center justify-center text-white shadow-lg">
                        <RefreshCw className="h-4 w-4 text-white/80 animate-spin-slow" />
                      </div>
                      <span className="text-[8px] text-white/60 font-mono mt-1">AXIORA X Sync</span>
                    </div>

                    <div className="relative z-10 flex flex-col items-center">
                      <div className="h-8 w-8 rounded-none bg-[#0A0A0B] border border-white/10 flex items-center justify-center text-[9px] font-mono text-white/60 shadow-lg">
                        DB
                      </div>
                      <span className="text-[8px] text-white/40 font-mono mt-1">Database</span>
                    </div>

                    <div className="relative z-10 flex flex-col items-center">
                      <div className="h-9 w-9 rounded-none bg-white flex items-center justify-center text-black font-semibold shadow-lg">
                        <LineChart className="h-4 w-4" />
                      </div>
                      <span className="text-[8px] text-white/80 font-mono mt-1">Growth KPI</span>
                    </div>
                  </div>
                </div>

                {/* Blueprint Key Features and CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-white/5">
                  <div className="flex flex-col space-y-2">
                    <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase">Core Included Modules:</span>
                    <div className="flex flex-wrap gap-2">
                      {activePoint.keyFeatures.slice(0, 3).map((f, i) => (
                        <span key={i} className="text-[10px] bg-white/[0.03] text-white/80 border border-white/10 px-2.5 py-1 rounded-none flex items-center space-x-1.5 font-mono">
                          <span className="h-1 w-1 rounded-full bg-white/40" />
                          <span>{f}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectSystemForProject(selectedSector, activePoint.systemName, activePoint.keyFeatures)}
                    className="w-full sm:w-auto px-10 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-[#E0E0E0] transition-colors duration-200 rounded-none cursor-pointer flex items-center justify-center space-x-2"
                    id={`solutions-cta-${activePoint.id}`}
                  >
                    <span>Configure in Planner</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
