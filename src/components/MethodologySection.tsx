import { useState } from 'react';
import { METHODOLOGY_STEPS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { GitCommit, Sparkles, CheckSquare, BarChart, Settings, Search, Megaphone } from 'lucide-react';

export default function MethodologySection() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const stepIcons = [
    <Search className="h-4 w-4" />,
    <Sparkles className="h-4 w-4" />,
    <Megaphone className="h-4 w-4" />,
    <CheckSquare className="h-4 w-4" />,
    <Settings className="h-4 w-4" />,
    <BarChart className="h-4 w-4" />
  ];

  // Extra rich details for the active step view
  const stepDetails = [
    {
      actions: [
        "Uncover key operation and growth blockers by interviewing key staff.",
        "Analyze competitor digital setups and identify conversion gaps.",
        "Map out exact client persona paths and decision trigger criteria.",
        "Perform deep audits on existing databases or CRM structures."
      ],
      outcome: "A clear, written diagnostic blueprint of your digital bottleneck."
    },
    {
      actions: [
        "Develop high-impact value propositions that communicate utility in seconds.",
        "Design direct copywriting directions focused on outcomes, not jargon.",
        "Refine project pricing matrices to align with measurable deliverables.",
        "Audit market presentation to establish your brand as a trusted authority."
      ],
      outcome: "A sharpened marketing and systems messaging framework ready for conversion."
    },
    {
      actions: [
        "Architect organic search frameworks built for customer intent.",
        "Draft tailored ad funnels that direct high-value traffic straight to solutions.",
        "Launch intelligent social referral setups to acquire qualified leads.",
        "Implement secure partner integration portals for mutual traffic syncing."
      ],
      outcome: "A steady, reliable stream of pre-qualified intent-driven visitors."
    },
    {
      actions: [
        "Create responsive, fluid user interfaces designed strictly for action.",
        "Enforce clear negative space principles and typography hierarchies.",
        "Embed frictionless call-to-actions and interactive forms.",
        "Optimize platform load speeds to guarantee lightning-fast engagement."
      ],
      outcome: "A premium, frictionless digital terminal that guides users to act."
    },
    {
      actions: [
        "Build secure, customized databases tailored to operational requirements.",
        "Integrate automated API pipelines to move information seamlessly between apps.",
        "Implement smart trigger systems to eliminate routine manual follow-ups.",
        "Eliminate human entry errors through rigid system validation schemas."
      ],
      outcome: "A silent operational machine running 24/7, saving dozens of staff hours."
    },
    {
      actions: [
        "Embed premium, server-safe analytics hooks to monitor key metrics.",
        "Perform dynamic A/B pipeline tests to maximize conversion performance.",
        "Run regular audit cycles to discover drop-offs and friction points.",
        "Adjust automated rules based on real field performance indicators."
      ],
      outcome: "A continuously optimized system that gets smarter and faster over time."
    }
  ];

  return (
    <section id="methodology" className="py-24 relative overflow-hidden bg-[#0A0A0B] border-b border-white/5">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-none mb-4">
            <GitCommit className="h-3.5 w-3.5 text-white/60" />
            <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-white/60 uppercase">Our Methodology</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-5">
            A structured, results-driven <br />
            <span className="text-white/30 italic font-serif">pathway to performance.</span>
          </h2>
          <p className="text-base text-white/60 font-light max-w-2xl mx-auto">
            Inspired by conversion-focused thinking, we follow a rigorous 6-stage process that removes speculation and delivers measurable, durable growth.
          </p>
        </div>

        {/* Timeline Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: 6 Steps Navigation Cards */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="text-[9px] font-mono font-bold text-white/40 uppercase tracking-widest pl-2 mb-2">
              Our 6-Step Implementation Cycle:
            </div>
            
            {METHODOLOGY_STEPS.map((step, index) => (
              <button
                key={index}
                onClick={() => setActiveStepIndex(index)}
                className={`w-full text-left p-4 sm:p-5 border transition-all duration-300 cursor-pointer flex items-center justify-between rounded-none ${
                  activeStepIndex === index
                    ? 'bg-white/[0.02] border-white/30'
                    : 'bg-transparent border-white/5 hover:border-white/15'
                }`}
                id={`methodology-step-btn-${index}`}
              >
                <div className="flex items-center space-x-4">
                  <div className={`h-10 w-10 flex items-center justify-center font-mono font-bold text-xs rounded-none ${
                    activeStepIndex === index 
                      ? 'bg-white text-black' 
                      : 'bg-white/5 text-white/40'
                  }`}>
                    {step.step}
                  </div>
                  <div>
                    <h3 className={`text-sm font-semibold tracking-wide transition-colors ${
                      activeStepIndex === index ? 'text-white' : 'text-white/70'
                    }`}>
                      {step.name}
                    </h3>
                    <p className="text-xs text-white/40 line-clamp-1 mt-0.5 font-light">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className={activeStepIndex === index ? 'text-white' : 'text-white/20'}>
                  {stepIcons[index]}
                </div>
              </button>
            ))}
          </div>

          {/* Right Column: Active Step Details Viewer */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStepIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="bg-white/[0.01] border border-white/5 rounded-none p-6 sm:p-8 flex flex-col justify-between h-full relative overflow-hidden shadow-none"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-5 mb-6">
                    <div>
                      <div className="flex items-center space-x-2 text-white/70 text-xs font-mono font-semibold uppercase tracking-widest">
                        <span>Phase {METHODOLOGY_STEPS[activeStepIndex].step}</span>
                        <span>•</span>
                        <span>{METHODOLOGY_STEPS[activeStepIndex].name}</span>
                      </div>
                      <h4 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white mt-1.5">
                        What We Focus On In This Phase
                      </h4>
                    </div>
                    <div className="h-12 w-12 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-white">
                      {stepIcons[activeStepIndex]}
                    </div>
                  </div>

                  {/* Operational Narrative Description */}
                  <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-6 font-light">
                    {METHODOLOGY_STEPS[activeStepIndex].description}
                  </p>

                  {/* Bullet deliverables list */}
                  <div className="space-y-3.5 mb-8">
                    <span className="block text-[9px] font-mono tracking-widest text-white/40 uppercase font-bold">Core Actions and Benchmarks:</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {stepDetails[activeStepIndex].actions.map((action, actionIndex) => (
                        <li key={actionIndex} className="text-xs sm:text-sm text-white/70 flex items-start space-x-3 bg-black border border-white/5 rounded-none p-3 font-light">
                          <span className="h-2 w-2 rounded-none bg-white/40 mt-1.5 flex-shrink-0" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Final Goal / Deliverable Card */}
                <div className="bg-white/[0.02] border border-white/10 rounded-none p-4 sm:p-5 flex items-center space-x-4">
                  <div className="h-10 w-10 rounded-none bg-white/10 flex items-center justify-center text-white flex-shrink-0">
                    <CheckSquare className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase font-semibold">Phase Benchmark Outcome:</span>
                    <p className="text-sm font-semibold text-white mt-0.5 font-mono">
                      {stepDetails[activeStepIndex].outcome}
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
