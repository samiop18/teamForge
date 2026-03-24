import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Plus, Star, ChevronLeft } from 'lucide-react';

const MOCK_RECOMMENDATIONS = [
  { id: 1, name: "David Kim", skills: ["AI/ML", "Python", "TensorFlow"], match: 98, role: "AI/ML Engineer" },
  { id: 2, name: "Sarah Park", skills: ["Backend", "Node.js", "MongoDB"], match: 94, role: "Backend Developer" },
  { id: 3, name: "Emma Wright", skills: ["DevOps", "Docker", "AWS"], match: 89, role: "DevOps Engineer" },
  { id: 4, name: "James Smith", skills: ["UI/UX", "Figma", "Research"], match: 85, role: "UI/UX Designer" },
  { id: 5, name: "Marcus Johnson", skills: ["Frontend", "React", "Tailwind"], match: 72, role: "Frontend Developer" },
];

export default function RecruiterView({ onBack, onComplete }) {
  const [currentSquad, setCurrentSquad] = useState([
    { id: 'me', name: "You (Leader)", skills: ["Frontend", "React", "UI/UX"], role: "Frontend Developer" }
  ]);
  const [recommendations, setRecommendations] = useState(MOCK_RECOMMENDATIONS);

  // Simplified logic to determine if a skill exists in squad
  const squadSkills = new Set(currentSquad.flatMap(member => member.skills));

  const handleAddMember = (candidate) => {
    setCurrentSquad([...currentSquad, candidate]);
    setRecommendations(recommendations.filter(r => r.id !== candidate.id));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full max-w-7xl mx-auto relative z-10 px-6 py-8 flex flex-col h-full overflow-y-auto"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8 mt-2 max-w-5xl mx-auto w-full">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full bg-[#111b21] border border-[#202c33] text-[#8696a0] hover:text-[#00a884] hover:border-[#00a884] transition-colors shadow-md"
          >
            <ChevronLeft size={24} />
          </button>
          <div>
            <h2 className="text-2xl md:text-4xl font-bold text-[#e9edef] tracking-tight">Forge a New Squad</h2>
            <p className="text-[#8696a0] text-sm md:text-base mt-1">Recruiting mode. Find your missing pieces.</p>
          </div>
        </div>
        <button 
          onClick={onComplete}
          disabled={currentSquad.length < 2}
          className={`px-6 md:px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${
            currentSquad.length >= 2 
            ? 'bg-[#00a884] hover:bg-[#00b08a] text-white shadow-[0_4px_15px_rgba(0,168,132,0.4)] hover:shadow-[0_6px_20px_rgba(0,168,132,0.6)] active:scale-95' 
            : 'bg-[#111b21] text-[#8696a0] cursor-not-allowed border border-[#202c33]'
          }`}
        >
          Calibrate Squad Matrix
        </button>
      </div>

      <div className="w-full max-w-5xl mx-auto flex flex-col gap-10 pb-16">
        
        {/* Current Squad Section */}
        <section className="bg-[#111b21] rounded-3xl border border-[#202c33] p-6 md:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00a884]/5 rounded-full blur-3xl rounded-tr-3xl pointer-events-none"></div>
          
          <h3 className="text-[#00a884] font-bold text-xl md:text-2xl mb-8 flex items-center gap-3 relative z-10">
            <User size={24} />
            Current Squad <span className="text-[#8696a0] font-medium ml-2 text-lg">({currentSquad.length}/5 Capacity)</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 relative z-10">
            <AnimatePresence>
              {currentSquad.map((member) => (
                <motion.div 
                  key={member.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#0b141a] border border-[#202c33] rounded-2xl p-6 flex flex-col shadow-inner"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-bold text-[#e9edef] text-lg">{member.name}</span>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-[#00a884] bg-[#00a884]/10 px-2.5 py-1 rounded inline-block border border-[#00a884]/20 shadow-sm">
                      {member.role}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {member.skills.map((skill, idx) => (
                      <span key={idx} className="text-xs font-medium bg-[#2a3942] text-[#8696a0] px-2.5 py-1.5 rounded-lg border border-[#202c33]">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {/* Empty slots */}
            {Array.from({ length: 5 - currentSquad.length }).map((_, idx) => (
              <div key={`empty-${idx}`} className="bg-[#0b141a]/40 border-2 border-dashed border-[#202c33] rounded-2xl p-6 flex flex-col items-center justify-center text-[#8696a0] min-h-[140px] opacity-70">
                <Plus size={28} className="mb-3 opacity-40" />
                <span className="text-sm font-semibold tracking-wide uppercase">Open Slot</span>
              </div>
            ))}
          </div>
        </section>

        {/* Recommended Candidates Section */}
        <section className="relative z-10">
          <div className="flex justify-between items-end mb-6 px-1">
            <div>
              <h3 className="text-[#00a884] font-bold text-xl md:text-2xl flex items-center gap-3">
                <Star size={24} />
                Recommended For You
              </h3>
              <p className="text-[#8696a0] text-sm md:text-base mt-2">Algorithm matched based on skills missing from your current squad configuration.</p>
            </div>
          </div>
          
          <div className="flex overflow-x-auto pb-8 pt-4 px-2 -mx-2 gap-6 snap-x snap-mandatory hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <AnimatePresence>
              {recommendations.map((candidate) => {
                // Determine if this candidate fills a gap
                const fillsGap = candidate.skills.some(skill => !squadSkills.has(skill));
                const matchColor = candidate.match >= 90 ? '#00a884' : candidate.match >= 80 ? '#4ade80' : '#ffbc00';

                return (
                  <motion.div 
                    key={candidate.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                    className="min-w-[300px] md:min-w-[340px] bg-[#111b21] border-2 border-[#202c33] hover:border-[#00a884]/40 rounded-3xl p-7 flex flex-col snap-start transition-colors group shadow-xl relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#00a884]/10 to-transparent pointer-events-none rounded-tr-3xl"></div>

                    <div className="flex justify-between items-start mb-5 relative z-10">
                      <div>
                        <h4 className="font-bold text-[#e9edef] text-xl mb-1">{candidate.name}</h4>
                        <p className="text-xs font-bold text-[#8696a0] tracking-wider uppercase">{candidate.role}</p>
                      </div>
                      <div 
                        className="flex flex-col items-center justify-center w-14 h-14 rounded-full border-[3px] shadow-sm bg-[#0b141a]"
                        style={{ borderColor: matchColor }}
                      >
                        <span className="text-sm font-black" style={{ color: matchColor }}>{candidate.match}%</span>
                      </div>
                    </div>
                    
                    {fillsGap && (
                      <div className="mb-5 text-[11px] font-black uppercase tracking-wider text-[#00a884] bg-[#00a884]/10 self-start px-3 py-1.5 rounded-lg border border-[#00a884]/20 shadow-[0_0_10px_rgba(0,168,132,0.1)] relative z-10">
                        Gap Filler Detected
                      </div>
                    )}

                    <div className="mb-8 relative z-10">
                      <div className="text-[10px] font-bold text-[#8696a0] mb-3 uppercase tracking-widest">Top Vectors</div>
                      <div className="flex flex-wrap gap-2">
                        {candidate.skills.slice(0, 3).map((skill, idx) => {
                          const isNewSkill = !squadSkills.has(skill);
                          return (
                            <span 
                              key={idx} 
                              className={`text-xs font-semibold px-3 py-1.5 rounded-lg border ${
                                isNewSkill 
                                ? 'bg-[#00a884]/10 text-[#00a884] border-[#00a884]/30' 
                                : 'bg-[#2a3942] text-[#8696a0] border-transparent'
                              }`}
                            >
                              {skill}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <button 
                      onClick={() => handleAddMember(candidate)}
                      className="mt-auto w-full py-3.5 rounded-xl border-2 border-[#202c33] group-hover:border-[#00a884] text-[#8696a0] group-hover:text-[#00a884] font-bold hover:bg-[#00a884] hover:!text-white transition-all active:scale-95 group-hover:shadow-[0_0_20px_rgba(0,168,132,0.2)] relative z-10"
                    >
                      Recruit to Squad
                    </button>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </section>

      </div>
    </motion.div>
  );
}
