import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, AlertCircle, ChevronLeft } from 'lucide-react';

const MY_SKILLS = new Set(["React", "Frontend", "UI/UX"]);

// Mock sorted by compatibility
const MOCK_OPEN_SQUADS = [
  { id: 1, name: "Gamma Protocol", missing: "React", missingRole: "Frontend Developer", compatibility: 98, membersCount: 4 },
  { id: 3, name: "Nexus Team", missing: "Figma", missingRole: "UI/UX Designer", compatibility: 85, membersCount: 4 },
  { id: 2, name: "Alpha Core", missing: "Python", missingRole: "AI/ML Engineer", compatibility: 45, membersCount: 3 },
];

export default function ApplicantView({ onBack }) {
  const [applied, setApplied] = useState(new Set());

  const handleApply = (id) => {
    setApplied(new Set([...applied, id]));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full max-w-4xl mx-auto relative z-10 px-6 py-8 flex flex-col h-full overflow-y-auto"
    >
      <div className="flex items-center gap-4 mb-10 w-full">
        <button 
          onClick={onBack}
          className="p-3 rounded-full bg-[#111b21] border border-[#202c33] text-[#8696a0] hover:text-[#00a884] hover:border-[#00a884] transition-colors shadow-lg"
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h2 className="text-3xl md:text-5xl font-bold text-[#e9edef] tracking-tight">Find My Synergy</h2>
          <p className="text-[#8696a0] mt-2 text-base md:text-lg">Showing squads looking for your exact skill vectors.</p>
        </div>
      </div>

      <div className="flex flex-col gap-8 pb-20 w-full">
        <AnimatePresence>
          {MOCK_OPEN_SQUADS.map((squad) => {
            const isMatch = MY_SKILLS.has(squad.missing);
            const hasApplied = applied.has(squad.id);

            return (
              <motion.div 
                key={squad.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-[#111b21] rounded-3xl border-2 p-8 md:p-10 flex flex-col md:flex-row gap-8 justify-between items-center transition-all overflow-hidden relative ${
                  isMatch ? 'border-[#00a884]/40 hover:border-[#00a884] shadow-[0_0_30px_rgba(0,168,132,0.15)]' : 'border-[#202c33] hover:border-[#8696a0]/50'
                }`}
              >
                {/* Subtle success background gradient for match */}
                {isMatch && (
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00a884]/5 to-transparent pointer-events-none"></div>
                )}

                <div className="flex-1 w-full relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <h3 className="text-3xl font-bold text-[#e9edef] tracking-tight">{squad.name}</h3>
                    <span className="text-[11px] font-black text-[#8696a0] bg-[#2a3942] px-3.5 py-1.5 rounded-full border border-[#202c33] uppercase tracking-widest shadow-inner">
                      {squad.membersCount}/5 Filled
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-[#ffbc00] bg-[#ffbc00]/10 border border-[#ffbc00]/30 px-5 py-2.5 rounded-xl w-max mb-6 shadow-sm">
                    <AlertCircle size={20} />
                    <span className="text-sm font-black tracking-widest uppercase text-[#ffbc00]">Missing: {squad.missing} ({squad.missingRole})</span>
                  </div>

                  {isMatch && (
                    <div className="flex items-center gap-3 text-[#00a884] bg-[#00a884]/10 border border-[#00a884]/20 px-5 py-2.5 rounded-xl w-max">
                      <Sparkles size={20} className="animate-pulse" />
                      <span className="text-sm font-bold tracking-wide">Your profile perfectly matches this requirement.</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-center gap-5 w-full md:w-auto mt-4 md:mt-0 relative z-10">
                  <div className="flex flex-col items-center justify-center w-24 h-24 rounded-full border-4 border-[#0b141a] bg-[#111b21] shadow-[0_0_20px_rgba(0,0,0,0.6)] relative">
                    {isMatch && (
                      <div className="absolute inset-0 rounded-full border-2 border-[#00a884] animate-ping opacity-20"></div>
                    )}
                    <span className="text-[#8696a0] text-[10px] font-bold uppercase tracking-widest mb-1">Match</span>
                    <span className={`text-3xl font-black ${isMatch ? 'text-[#00a884] drop-shadow-[0_0_8px_rgba(0,168,132,0.5)]' : 'text-[#e9edef]'}`}>{squad.compatibility}%</span>
                  </div>
                  
                  <button 
                    onClick={() => handleApply(squad.id)}
                    disabled={hasApplied}
                    className={`w-full md:w-48 py-3.5 rounded-xl font-bold transition-all flex justify-center items-center gap-2 text-sm uppercase tracking-wider ${
                      hasApplied
                      ? 'bg-[#2a3942] text-[#8696a0] border border-[#202c33] cursor-not-allowed shadow-inner'
                      : isMatch 
                        ? 'bg-[#00a884] hover:bg-[#00b08a] text-white shadow-[0_4px_20px_rgba(0,168,132,0.4)] hover:shadow-[0_6px_25px_rgba(0,168,132,0.6)] active:scale-95 border border-[#00a884]' 
                        : 'bg-[#111b21] border-2 border-[#8696a0] text-[#e9edef] hover:bg-[#202c33] active:scale-95'
                    }`}
                  >
                    {hasApplied ? "Request Sent" : isMatch ? "Perfect Fit" : "Request to Join"}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
