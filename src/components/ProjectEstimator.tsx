import { useState, useEffect, FormEvent } from 'react';
import { Sector, ProjectProposal } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileSpreadsheet, 
  Layers, 
  Send, 
  CheckCircle2, 
  Cpu, 
  Hourglass, 
  Server, 
  Database,
  ArrowRight,
  ClipboardCheck,
  RefreshCw,
  Plus,
  Trash2
} from 'lucide-react';

interface ProjectEstimatorProps {
  initialSector?: Sector;
  initialSystemName?: string;
  initialFeatures?: string[];
  onClose?: () => void;
}

export default function ProjectEstimator({ 
  initialSector = 'business', 
  initialSystemName = '', 
  initialFeatures = [], 
  onClose 
}: ProjectEstimatorProps) {
  
  const [sector, setSector] = useState<Sector>(initialSector);
  const [systemName, setSystemName] = useState(initialSystemName);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(initialFeatures);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [orgName, setOrgName] = useState('');
  const [message, setMessage] = useState('');
  
  // Custom custom features list
  const [customFeatureInput, setCustomFeatureInput] = useState('');
  
  // Simulation states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [generatedBlueprint, setGeneratedBlueprint] = useState<ProjectProposal | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Available options for systems based on Sector
  const systemOptions: Record<Sector, string[]> = {
    business: ['Customer Acquisition Engine', 'Operational Sync Hub', 'Analytical Decision Center', 'Custom Business CRM'],
    school: ['Digital Enrollment Portal', 'School Community Portal', 'Smart Ledger & Tuition System', 'School Administrative Portal'],
    ngo: ['Donor Stewardship Ledger', 'Volunteer Dispatch System', 'Impact Analytics Engine', 'NGO Management Hub']
  };

  // Predefined feature options by sector
  const defaultFeaturesBySector: Record<Sector, string[]> = {
    business: [
      'Conversion-Optimized Funnel Forms',
      'Automated Invoicing & Ledger Updates',
      'Unified Business KPI Analytics Dashboard',
      'Real-Time Slack/Email Inbound Leads Syncing',
      'Automatic Meeting Scheduling Integrations',
      'Secure Client Portal & File Repository'
    ],
    school: [
      'Interactive Multi-Step Application Gateway',
      'Secure Parent-Teacher Communication Portal',
      'Cloud Document Uploads with Auto-Verification',
      'Online Tuition Billing & Instant Invoices',
      'Automatic Grading & Student Progress Logs',
      'Administrative Staff Operational Dashboard'
    ],
    ngo: [
      'Donor Relationship Stewardship Database',
      'Automatic Visual Audit Tax Receipt Dispatch',
      'Interactive Volunteer Shift Coordination Calendar',
      'Mobile/Offline Field Impact Report Forms',
      'Geographical Impact Distribution Maps',
      'Active Campaigns Progress Gauge Tracker'
    ]
  };

  // Sync if props change
  useEffect(() => {
    if (initialSector) setSector(initialSector);
    if (initialSystemName) setSystemName(initialSystemName);
    if (initialFeatures.length > 0) setSelectedFeatures(initialFeatures);
  }, [initialSector, initialSystemName, initialFeatures]);

  // Handle Sector Change
  const handleSectorChange = (selectedSec: Sector) => {
    setSector(selectedSec);
    setSystemName(systemOptions[selectedSec][0]);
    setSelectedFeatures(defaultFeaturesBySector[selectedSec].slice(0, 4));
  };

  // Initialize defaults if empty
  useEffect(() => {
    if (!systemName) {
      setSystemName(systemOptions[sector][0]);
    }
    if (selectedFeatures.length === 0) {
      setSelectedFeatures(defaultFeaturesBySector[sector].slice(0, 4));
    }
  }, [sector]);

  // Toggle standard features
  const handleToggleFeature = (feature: string) => {
    if (selectedFeatures.includes(feature)) {
      setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
    } else {
      setSelectedFeatures([...selectedFeatures, feature]);
    }
  };

  // Add custom features
  const handleAddCustomFeature = (e: FormEvent) => {
    e.preventDefault();
    if (customFeatureInput.trim()) {
      setSelectedFeatures([...selectedFeatures, customFeatureInput.trim()]);
      setCustomFeatureInput('');
    }
  };

  // Remove feature
  const handleRemoveFeature = (feature: string) => {
    setSelectedFeatures(selectedFeatures.filter(f => f !== feature));
  };

  // Simulated architecture compiler process steps
  const analysisSteps = [
    'Mapping business pain points against AXIORA X architecture principles...',
    'Drafting secure system schema models & entity boundaries...',
    'Calculating automation flow triggers & API sync thresholds...',
    'Validating regulatory compliance guidelines & local encryption rules...',
    'Generating performance metrics, timeline scopes, and technical recommendations...'
  ];

  // Compile Blueprint handler
  const handleCompileBlueprint = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email || !orgName) {
      alert('Please fill out your name, email, and organization to compile your blueprint.');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisStep(0);

    // Run simulated steps
    const interval = setInterval(() => {
      setAnalysisStep((prev) => {
        if (prev >= analysisSteps.length - 1) {
          clearInterval(interval);
          
          // Complete Simulation & Generate
          setTimeout(() => {
            setIsAnalyzing(false);
            
            // Calc estimated timeline based on complexity
            const complexityScore = selectedFeatures.length;
            let estimatedTimeline = '3-5 weeks';
            if (complexityScore > 6) estimatedTimeline = '6-8 weeks';
            else if (complexityScore > 4) estimatedTimeline = '4-6 weeks';

            const newBlueprint: ProjectProposal = {
              id: 'AXX-' + Math.floor(1000 + Math.random() * 9000),
              name,
              email,
              organizationName: orgName,
              sector,
              primaryGoal: systemName,
              features: selectedFeatures,
              message,
              status: 'pending',
              timestamp: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              estimatedTimeline
            };

            setGeneratedBlueprint(newBlueprint);
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 1000);
  };

  // Final submit handler
  const handleFinalSubmit = () => {
    if (!generatedBlueprint) return;
    
    // Read and update locally stored proposals
    const existing = localStorage.getItem('axiorax_proposals');
    const proposals = existing ? JSON.parse(existing) : [];
    proposals.push(generatedBlueprint);
    localStorage.setItem('axiorax_proposals', JSON.stringify(proposals));

    setIsSubmitted(true);
  };

  const dbRecommendations: Record<Sector, { db: string, sync: string }> = {
    business: {
      db: "Relational PostgreSQL database for secure client directories & ledger stability.",
      sync: "Automated trigger syncing via multi-endpoint RESTful APIs & webhooks."
    },
    school: {
      db: "Structured transactional databases with historical student audit logs.",
      sync: "Secure parent role-access gates & automatic PDF billing builders."
    },
    ngo: {
      db: "GDPR & audit-compliant donor ledger vaults.",
      sync: "Public transparency charts syncing automatically with field reporting portals."
    }
  };

  return (
    <div className="w-full bg-[#0A0A0B] border border-white/10 rounded-none p-6 sm:p-8 relative overflow-hidden shadow-none">
      
      {/* Visual Accent Lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/20" />

      {/* Main Container */}
      <div>
        
        {/* Header Block */}
        <div className="flex items-start justify-between border-b border-white/10 pb-5 mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white/[0.04] border border-white/10 text-white rounded-none">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white">
                AXIORA X Digital Project Planner
              </h3>
              <p className="text-[10px] text-white/50 font-mono mt-0.5 tracking-wider uppercase">
                Outcome-Driven System Builder & Estimator
              </p>
            </div>
          </div>
          
          {onClose && (
            <button 
              onClick={onClose}
              className="text-white/50 hover:text-white transition-colors px-3 py-1 text-xs rounded-none bg-transparent border border-white/10 cursor-pointer"
            >
              Close
            </button>
          )}
        </div>

        {/* Dynamic States */}
        <AnimatePresence mode="wait">
          
          {/* STATE 1: Simulation Loading */}
          {isAnalyzing && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="py-16 flex flex-col items-center justify-center text-center min-h-[400px]"
            >
              <div className="relative h-20 w-20 flex items-center justify-center mb-8">
                <div className="absolute inset-0 rounded-none border-2 border-white/5" />
                <div className="absolute inset-0 rounded-none border-2 border-white border-t-transparent animate-spin" />
                <Cpu className="h-8 w-8 text-white animate-pulse" />
              </div>
              
              <h4 className="font-display text-lg font-semibold text-white mb-3">
                Compiling Custom Digital Solution Blueprint...
              </h4>
              
              <div className="max-w-md bg-black border border-white/5 rounded-none p-5 mt-4 min-h-[70px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={analysisStep}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="text-xs text-white/70 font-mono leading-relaxed"
                  >
                    {analysisSteps[analysisStep]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <span className="text-[9px] font-mono text-white/40 mt-6 tracking-widest uppercase">
                Step {analysisStep + 1} of {analysisSteps.length}
              </span>
            </motion.div>
          )}

          {/* STATE 2: Blueprint Generated Output */}
          {!isAnalyzing && generatedBlueprint && !isSubmitted && (
            <motion.div
              key="blueprint"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              
              {/* Success Badge */}
              <div className="bg-white/[0.02] border border-white/10 rounded-none p-4 flex items-center space-x-3">
                <CheckCircle2 className="h-5 w-5 text-white/80 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Custom Architecture Compiled Successfully</h4>
                  <p className="text-xs text-white/50 mt-0.5">
                    Your bottlenecks have been mapped against our outcomes-first system principles.
                  </p>
                </div>
              </div>

              {/* Blueprint Display Document */}
              <div className="bg-black border border-white/10 rounded-none p-6 sm:p-8 relative overflow-hidden shadow-none">
                <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-white/30 select-none">
                  ID: {generatedBlueprint.id}
                </div>

                {/* Doc Header */}
                <div className="border-b border-white/10 pb-5 mb-6 flex flex-col sm:flex-row justify-between gap-4">
                  <div>
                    <span className="text-[9px] font-mono tracking-widest text-white/40 uppercase">
                      AXIORA X Proposed Platform Scope
                    </span>
                    <h5 className="font-display text-xl font-semibold text-white mt-1">
                      {generatedBlueprint.primaryGoal}
                    </h5>
                    <span className="text-xs text-white/50 mt-0.5 block">
                      Prepared for {generatedBlueprint.organizationName} ({generatedBlueprint.name})
                    </span>
                  </div>

                  <div className="bg-[#0A0A0B] border border-white/10 rounded-none p-3 flex flex-col justify-center items-center h-fit">
                    <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Est. Timeline</span>
                    <span className="text-sm font-semibold text-white flex items-center space-x-1.5 mt-0.5">
                      <Hourglass className="h-3.5 w-3.5 text-white/60" />
                      <span>{generatedBlueprint.estimatedTimeline}</span>
                    </span>
                  </div>
                </div>

                {/* Doc Body: Database & Pipeline architecture recommendation */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  
                  <div className="bg-[#0A0A0B] border border-white/5 rounded-none p-4 flex items-start space-x-3">
                    <Database className="h-4.5 w-4.5 text-white/60 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider block">Recommended Data Schema:</span>
                      <p className="text-xs text-white/70 mt-1 font-light leading-relaxed">
                        {dbRecommendations[generatedBlueprint.sector].db}
                      </p>
                    </div>
                  </div>

                  <div className="bg-[#0A0A0B] border border-white/5 rounded-none p-4 flex items-start space-x-3">
                    <Server className="h-4.5 w-4.5 text-white/60 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-[9px] font-mono text-white/40 uppercase tracking-wider block">Pipeline Sync Protocol:</span>
                      <p className="text-xs text-white/70 mt-1 font-light leading-relaxed">
                        {dbRecommendations[generatedBlueprint.sector].sync}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Included Features list */}
                <div className="space-y-3 mb-6">
                  <span className="block text-[9px] font-mono tracking-widest text-white/40 uppercase font-bold">Included Functional Deliverables:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {generatedBlueprint.features.map((feature, i) => (
                      <div key={i} className="text-xs text-white/70 flex items-center space-x-2 bg-white/[0.01] p-2.5 rounded-none border border-white/5">
                        <CheckCircle2 className="h-4 w-4 text-white/40 flex-shrink-0" />
                        <span className="truncate">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Message if any */}
                {generatedBlueprint.message && (
                  <div className="border-t border-white/10 pt-4 mt-4">
                    <span className="block text-[9px] font-mono text-white/40 uppercase font-bold">Specific Bottlenecks Provided:</span>
                    <p className="text-xs text-white/60 italic bg-white/[0.01] p-3 rounded-none border border-white/5 mt-1 font-light">
                      "{generatedBlueprint.message}"
                    </p>
                  </div>
                )}

              </div>

              {/* Submit Scope Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
                <button
                  onClick={() => setGeneratedBlueprint(null)}
                  className="w-full sm:w-auto px-5 py-3 rounded-none border border-white/10 hover:border-white/30 hover:text-white text-white/60 text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer bg-transparent"
                >
                  Modify Blueprint Scope
                </button>
                
                <button
                  onClick={handleFinalSubmit}
                  className="w-full sm:w-auto px-6 py-3 rounded-none bg-white hover:bg-white/90 text-black text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all duration-200 cursor-pointer"
                >
                  <span>Submit Blueprint to Axiora X architects</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>

            </motion.div>
          )}

          {/* STATE 3: Final Submitted Confirmation */}
          {!isAnalyzing && isSubmitted && (
            <motion.div
              key="submitted"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-16 text-center min-h-[400px] flex flex-col items-center justify-center"
            >
              <div className="h-16 w-16 bg-white/5 border border-white/10 rounded-none flex items-center justify-center text-white mb-6">
                <ClipboardCheck className="h-6 w-6" />
              </div>

              <h4 className="font-display text-xl font-semibold text-white mb-2">
                Blueprint Lodged Successfully!
              </h4>
              <p className="text-white/60 max-w-md mx-auto mb-8 text-sm font-light leading-relaxed">
                Thank you for submitting your custom platform scope. An AXIORA X solution architect will review your bottlenecks against our database templates and email you a formatted PDF blueprint along with a calendar invite within 12 business hours.
              </p>

              <div className="flex space-x-4">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setGeneratedBlueprint(null);
                    setSelectedFeatures([]);
                    setSystemName('');
                    setName('');
                    setEmail('');
                    setOrgName('');
                    setMessage('');
                  }}
                  className="px-5 py-2.5 bg-transparent border border-white/10 hover:border-white/30 text-white/70 hover:text-white text-xs font-semibold uppercase tracking-widest rounded-none cursor-pointer"
                >
                  Create New Blueprint
                </button>
                {onClose && (
                  <button
                    onClick={onClose}
                    className="px-5 py-2.5 bg-white hover:bg-white/90 text-black text-xs font-semibold uppercase tracking-widest rounded-none cursor-pointer"
                  >
                    Close Planner
                  </button>
                )}
              </div>
            </motion.div>
          )}

          {/* STATE 0: Interactive Scope Planner Form */}
          {!isAnalyzing && !generatedBlueprint && !isSubmitted && (
            <motion.form
              key="form"
              onSubmit={handleCompileBlueprint}
              className="grid grid-cols-1 md:grid-cols-12 gap-8"
            >
              
              {/* Form Left: Sector, System, and Contact */}
              <div className="md:col-span-7 space-y-5">
                
                {/* 1. Sector Selection */}
                <div>
                  <label className="block text-[9px] font-mono font-bold text-white/40 uppercase tracking-widest mb-3">
                    01. Sector Profile
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['business', 'school', 'ngo'] as Sector[]).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleSectorChange(s)}
                        className={`py-3 px-2 border text-xs font-semibold transition-all duration-200 cursor-pointer text-center capitalize rounded-none ${
                          sector === s
                            ? 'bg-white text-black border-white'
                            : 'bg-transparent border-white/10 text-white/50 hover:border-white/20 hover:text-white'
                        }`}
                      >
                        {s === 'ngo' ? 'NGO' : s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Target Platform Selection */}
                <div>
                  <label htmlFor="target-system" className="block text-[9px] font-mono font-bold text-white/40 uppercase tracking-widest mb-2">
                    02. Target System Archetype
                  </label>
                  <select
                    id="target-system"
                    value={systemName}
                    onChange={(e) => setSystemName(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-white text-sm focus:outline-none focus:border-white/30"
                  >
                    {systemOptions[sector].map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 3. Contact Credentials */}
                <div className="space-y-3.5 border-t border-white/10 pt-4">
                  <label className="block text-[9px] font-mono font-bold text-white/40 uppercase tracking-widest">
                    03. Your Profile
                  </label>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Your Name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-white/30"
                    />
                    <input
                      type="email"
                      placeholder="Your Email Address"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-white/30"
                    />
                  </div>

                  <input
                    type="text"
                    placeholder="Organization or School Name"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-white/30"
                  />

                  <textarea
                    placeholder="Describe the operational bottlenecks or manual issues slowing your organization down..."
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-white/30 resize-none"
                  />
                </div>

              </div>

              {/* Form Right: Interactive Feature Architect */}
              <div className="md:col-span-5 flex flex-col justify-between">
                <div>
                  <label className="block text-[9px] font-mono font-bold text-white/40 uppercase tracking-widest mb-3">
                    04. Core included Modules ({selectedFeatures.length})
                  </label>
                  
                  {/* Selectors */}
                  <div className="bg-black border border-white/5 rounded-none p-4 max-h-64 overflow-y-auto space-y-2">
                    {defaultFeaturesBySector[sector].map((feature) => {
                      const isSelected = selectedFeatures.includes(feature);
                      return (
                        <div
                          key={feature}
                          onClick={() => handleToggleFeature(feature)}
                          className={`flex items-start space-x-2.5 p-2 rounded-none cursor-pointer text-xs transition-colors select-none ${
                            isSelected 
                              ? 'bg-white/[0.03] border border-white/20 text-white' 
                              : 'hover:bg-white/[0.01] text-white/40'
                          }`}
                        >
                          <div className={`mt-0.5 h-3.5 w-3.5 flex items-center justify-center border rounded-none ${
                            isSelected ? 'bg-white border-white text-black' : 'border-white/20'
                          }`}>
                            {isSelected && <span className="text-[9px] font-bold">✓</span>}
                          </div>
                          <span>{feature}</span>
                        </div>
                      );
                    })}

                    {/* Custom added list items if any */}
                    {selectedFeatures.filter(f => !defaultFeaturesBySector[sector].includes(f)).map((customFeature) => (
                      <div
                        key={customFeature}
                        className="flex items-center justify-between p-2 rounded-none bg-white/[0.02] border border-white/10 text-white text-xs"
                      >
                        <div className="flex items-center space-x-2.5 truncate">
                          <CheckCircle2 className="h-3.5 w-3.5 text-white/60 flex-shrink-0" />
                          <span className="truncate">{customFeature}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveFeature(customFeature)}
                          className="text-white/40 hover:text-white p-0.5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add Custom Feature Row */}
                  <div className="mt-3 flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder="Add custom module requirement..."
                      value={customFeatureInput}
                      onChange={(e) => setCustomFeatureInput(e.target.value)}
                      className="flex-1 bg-black border border-white/10 rounded-none px-3 py-1.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-white/30"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomFeature}
                      className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-none text-white transition-colors cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Compile Trigger */}
                <div className="mt-8 border-t border-white/10 pt-5">
                  <div className="text-xs text-white/50 mb-4 font-mono flex items-start space-x-2">
                    <span>💡</span>
                    <span>AXIORA X turns digital presence into useful systems that solve real problems. Let's model yours.</span>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full py-4 bg-white hover:bg-white/90 text-black text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 rounded-none active:scale-[0.99] cursor-pointer"
                    id="estimator-submit-scope"
                  >
                    <span>Compile Custom Digital Blueprint</span>
                    <RefreshCw className="h-4 w-4 animate-spin-slow" />
                  </button>
                </div>

              </div>

            </motion.form>
          )}

        </AnimatePresence>

      </div>
    </div>
  );
}
