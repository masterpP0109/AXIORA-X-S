import { SERVICE_SOLUTIONS } from '../data';
import { motion } from 'motion/react';
import { 
  Globe, 
  Code, 
  Terminal, 
  CheckCircle2, 
  AlertTriangle, 
  ChevronRight,
  Sparkles,
  Database
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  
  const serviceIcons = [
    <Globe className="h-5 w-5 text-white/80" />,
    <Database className="h-5 w-5 text-white/80" />,
    <Terminal className="h-5 w-5 text-white/80" />
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <section id="services" className="py-24 relative bg-[#0A0A0B] border-b border-white/5">
      {/* Subtle blur accent */}
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-none mb-4">
            <Code className="h-3.5 w-3.5 text-white/60" />
            <span className="text-[9px] font-mono font-bold tracking-[0.2em] text-white/60 uppercase">Outcome-Driven Architecture</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white mb-5">
            Systems that work. <br />
            <span className="text-white/30 italic font-serif">Not just code and pages.</span>
          </h2>
          <p className="text-base text-white/60 font-light max-w-2xl mx-auto">
            We don't simply list technical capabilities. We build digital systems specifically designed to remove operational roadblocks and accelerate client growth.
          </p>
        </div>

        {/* Services Grid (3 Columns) */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
        >
          {SERVICE_SOLUTIONS.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group relative flex flex-col justify-between bg-white/[0.01] border border-white/5 p-6 sm:p-8 transition-all duration-300 hover:bg-white/[0.02] hover:border-white/15 rounded-none shadow-none"
            >
              <div>
                {/* Header Icon + Sub Category */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-white/[0.03] rounded-none group-hover:bg-white/[0.05] transition-colors">
                    {serviceIcons[index]}
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-white/40 uppercase tracking-widest">
                    {service.sub}
                  </span>
                </div>

                {/* Main Solution-First Headline */}
                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white mb-6 group-hover:text-white transition-colors">
                  {service.title}
                </h3>

                {/* Structure: Problem -> Solution -> Outcome */}
                <div className="space-y-5 border-t border-white/5 pt-5 mb-8">
                  
                  {/* Problem Statement */}
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-4.5 w-4.5 text-white/40 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="block text-[9px] font-mono tracking-widest text-white/40 uppercase font-semibold">The Problem</span>
                      <p className="text-sm text-white/75 mt-1 font-light">
                        {service.problem}
                      </p>
                    </div>
                  </div>

                  {/* Solution Statement */}
                  <div className="flex items-start space-x-3">
                    <Sparkles className="h-4.5 w-4.5 text-white/40 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="block text-[9px] font-mono tracking-widest text-white/40 uppercase font-semibold">Our Solution</span>
                      <p className="text-sm text-white/75 mt-1 font-light">
                        {service.solution}
                      </p>
                    </div>
                  </div>

                  {/* Outcome Statement */}
                  <div className="flex items-start space-x-3">
                    <CheckCircle2 className="h-4.5 w-4.5 text-white/80 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="block text-[9px] font-mono tracking-widest text-white/40 uppercase font-semibold">The Outcome</span>
                      <p className="text-sm text-white font-medium mt-1">
                        {service.outcome}
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Bottom Deliverables & CTA */}
              <div className="border-t border-white/5 pt-6 mt-auto">
                <div className="mb-6">
                  <span className="block text-[9px] font-mono tracking-widest text-white/40 uppercase font-bold mb-3">Key Features We Architect:</span>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="text-xs text-white/60 flex items-center space-x-1.5 font-light">
                        <ChevronRight className="h-3.5 w-3.5 text-white/30 flex-shrink-0" />
                        <span className="truncate">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onSelectService(service.sub)}
                  className="w-full py-3 bg-[#0A0A0B] hover:bg-white hover:text-black border border-white/20 hover:border-white text-white text-xs font-bold uppercase tracking-widest transition-all duration-200 rounded-none cursor-pointer flex items-center justify-center space-x-2"
                  id={`services-select-btn-${index}`}
                >
                  <span>Build This Solution</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-white/[0.01] border border-white/5 rounded-none p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h4 className="font-display text-lg sm:text-xl font-semibold text-white mb-2">
              Have a highly specialized enterprise bottleneck?
            </h4>
            <p className="text-sm text-white/60 leading-relaxed font-light">
              We design custom databases, legacy synchronization portals, and administrative gateways tailored specifically to schools, NGO ledgers, and growing service teams.
            </p>
          </div>
          <button
            onClick={() => onSelectService('Custom System')}
            className="px-10 py-5 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-[#E0E0E0] transition-colors rounded-none cursor-pointer whitespace-nowrap"
            id="services-custom-cta"
          >
            Request Custom Blueprint
          </button>
        </div>

      </div>
    </section>
  );
}
