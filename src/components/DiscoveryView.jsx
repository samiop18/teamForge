import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, UsersRound, MessageCircle, Send, CheckCircle2, Loader2, Sparkles, MapPin } from 'lucide-react';
import { usePerformance } from '../hooks/usePerformance';

export default function DiscoveryView({ onNavigate }) {
  const { isLowPower } = usePerformance();
  const [searchRole, setSearchRole] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [appliedTeams, setAppliedTeams] = useState([]);

  // Mock data representing teams looking for the searched role
  const recommendedTeams = [
    { id: 101, name: "Quantum Builders", leader: { name: "Alex Mercer", initials: "AM" }, missingVectors: [searchRole || "Frontend Dev", "UI/UX Designer"], capacity: 5, filled: 3, description: "Building next-gen decentralized scalable apps. We need strong developers to translate complex matrices into beautiful applications." },
    { id: 102, name: "Data Wraiths", leader: { name: "Samantha Lee", initials: "SL" }, missingVectors: ["Backend Dev", searchRole || "Frontend Dev", "ML Engineer"], capacity: 4, filled: 1, description: "Aggressively pursuing big data AI architectures. Looking for early members to build out the core infrastructure and dashboards." },
    { id: 103, name: "Nexus Innovators", leader: { name: "Chris Evans", initials: "CE" }, missingVectors: [searchRole || "Frontend Dev"], capacity: 3, filled: 2, description: "Finishing up the last module of our fin-tech pipeline. Just need one dedicated resource to cross the finish line." },
    { id: 104, name: "Neon Protocol", leader: { name: "Tara Jenkins", initials: "TJ" }, missingVectors: [searchRole || "Security Engineer", "DevOps"], capacity: 5, filled: 2, description: "Building a zero-knowledge cryptography layer for IoT devices. We need security experts." },
    { id: 105, name: "Void Architects", leader: { name: "Marcus Thorne", initials: "MT" }, missingVectors: ["Data Scientist", searchRole || "Backend Dev"], capacity: 4, filled: 2, description: "Analyzing deep space telemetry data. Looking for talented engineers to optimize our data lakes." },
    { id: 106, name: "AeroDynamics", leader: { name: "Luisa Silva", initials: "LS" }, missingVectors: [searchRole || "Aerospace Engineer", "Embedded C++"], capacity: 6, filled: 4, description: "Drone swarm synchronization project. Immediate need for low-level programming skills." },
    { id: 107, name: "Syntax Errors", leader: { name: "Bob Martin", initials: "BM" }, missingVectors: ["QA Tester", searchRole || "Technical Writer"], capacity: 3, filled: 1, description: "We just hack things together for fun. Right now we need someone to document what we did." },
    { id: 108, name: "Cyber Knights", leader: { name: "Fiona Gallagher", initials: "FG" }, missingVectors: [searchRole || "Full Stack", "Graphic Designer"], capacity: 5, filled: 3, description: "Developing an RPG with blockchain elements. Full stack developer needed for our marketplace." },
    { id: 109, name: "Alpha Squad", leader: { name: "David Chen", initials: "DC" }, missingVectors: ["Cloud Architect", searchRole || "SysAdmin"], capacity: 4, filled: 2, description: "Migrating enterprise monolithic architectures to microservices. Serious engineers only." },
    { id: 110, name: "Bio Hackers", leader: { name: "Elena Rostova", initials: "ER" }, missingVectors: [searchRole || "Bioinformatics", "Python Dev"], capacity: 5, filled: 4, description: "Using ML to predict protein folding. One slot left for our final push." },
    { id: 111, name: "Crypto Vanguard", leader: { name: "Zane Malik", initials: "ZM" }, missingVectors: ["Solidity Dev", searchRole || "Smart Contract Auditor"], capacity: 4, filled: 2, description: "DeFi lending protocol pre-launch. We need an auditor immediately." },
    { id: 112, name: "Pixel Pushers", leader: { name: "Jessica Day", initials: "JD" }, missingVectors: [searchRole || "React Native Dev"], capacity: 3, filled: 2, description: "Cross-platform mobile app for local communities. React Native expertise is a must." },
    { id: 113, name: "Robo Dynamics", leader: { name: "Tom Baker", initials: "TB" }, missingVectors: ["Robotics Engineer", searchRole || "Machine Vision"], capacity: 6, filled: 3, description: "Autonomous warehouse robots. Seeking computer vision specialists." },
    { id: 114, name: "Echo Security", leader: { name: "Nina Kraviz", initials: "NK" }, missingVectors: [searchRole || "Penetration Tester", "Network Admin"], capacity: 4, filled: 1, description: "Offensive security consulting startup. Looking for talented red teamers." },
    { id: 115, name: "Neural Networx", leader: { name: "Omar Farooq", initials: "OF" }, missingVectors: ["AI Reseacher", searchRole || "Data Engineer", "Frontend Dev"], capacity: 5, filled: 1, description: "Training massive language models from scratch. We need a team to build the data pipelines." }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchRole.trim()) return;
    
    setIsSearching(true);
    setHasSearched(false);
    
    // Simulate ML Engine scraping algorithms
    setTimeout(() => {
      setIsSearching(false);
      setHasSearched(true);
    }, 1800);
  };

  const handleApply = (teamId) => {
    if (!appliedTeams.includes(teamId)) {
      setAppliedTeams(prev => [...prev, teamId]);
    }
  };

  // Container variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: isLowPower ? 0.05 : 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="p-6 md:p-8 lg:p-10 w-full max-w-6xl mx-auto min-h-full flex flex-col relative z-10 pb-20">
      
      {/* Header */}
      <div className="mb-10 w-full border-b border-[#202c33]/60 pb-8">
        <h2 className="text-4xl md:text-5xl font-black text-[#e9edef] tracking-tight mb-3 flex items-center gap-4">
          Discovery Protocol
        </h2>
        <p className="text-[#8696a0] font-bold max-w-2xl text-base leading-relaxed tracking-wide">
          Enter your specialized neural vector below. The ML engine will query the active ecosystem and recommend squads actively seeking your skillset.
        </p>
      </div>

      {/* Main Container */}
      <div className="flex flex-col gap-10">
        
        {/* Search Input Area */}
        <motion.div 
          initial={isLowPower ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`bg-[#111b21]/90 ${isLowPower ? '' : 'backdrop-blur-3xl'} rounded-[2.5rem] border-[1.5px] border-[#202c33] shadow-[0_30px_80px_rgba(0,0,0,0.5)] p-8 md:p-12 w-full relative overflow-hidden`}
        >
          {/* Subtle glow */}
          {!isLowPower && <div className="absolute top-0 right-0 w-80 h-80 bg-[#00a884]/5 rounded-full blur-[100px] pointer-events-none"></div>}

          <form onSubmit={handleSearch} className="flex flex-col gap-6 relative z-10">
            <h3 className="text-sm font-black text-[#00a884] uppercase tracking-[0.25em] flex items-center gap-3">
               <Compass size={18} strokeWidth={2.5} /> Specify Target Vector
            </h3>

            <div className="relative flex items-center group">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-[#8696a0] group-focus-within:text-[#00a884] transition-colors">
                <Search size={24} strokeWidth={2.5} />
              </div>
              <input
                type="text"
                value={searchRole}
                onChange={(e) => setSearchRole(e.target.value)}
                placeholder="e.g. Frontend Dev, UI/UX, AI Specialist..."
                className="w-full bg-[#0b141a]/60 text-[#e9edef] pl-16 pr-40 py-6 border-[3px] border-[#202c33] focus:border-[#00a884] hover:border-[#202c33]/80 focus:bg-[#0b141a] focus:outline-none transition-all font-bold text-xl rounded-2xl shadow-inner placeholder-[#202c33]"
              />
              <button
                type="submit"
                disabled={isSearching || !searchRole.trim()}
                className="absolute right-3 px-8 py-4 bg-[#00a884] hover:bg-[#00b08a] disabled:bg-[#202c33] disabled:text-[#8696a0] text-white rounded-xl font-black tracking-widest uppercase transition-colors flex items-center gap-2 outline-none shadow-lg active:scale-95"
              >
                {isSearching ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
                {isSearching ? 'Scanning' : 'Query'}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Searching Animation Feed */}
        <AnimatePresence mode="wait">
          {isSearching && (
            <motion.div
              key="searching"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center p-16 text-center"
            >
              <div className="relative w-24 h-24 flex items-center justify-center mb-6">
                 {/* Outer ripple bounds */}
                 {!isLowPower && (
                   <React.Fragment>
                     <motion.div 
                        animate={{ scale: [1, 2], opacity: [0.8, 0] }} 
                        transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full border border-[#00a884]/40" 
                     />
                     <motion.div 
                        animate={{ scale: [1, 1.5], opacity: [1, 0] }} 
                        transition={{ repeat: Infinity, duration: 2, ease: "easeOut", delay: 0.5 }}
                        className="absolute inset-2 rounded-full border border-[#00a884]/60" 
                     />
                   </React.Fragment>
                 )}
                 <div className={`w-12 h-12 bg-[#00a884] rounded-full flex items-center justify-center shadow-[0_0_30px_#00a884]`}>
                   <Compass size={24} className={`text-white ${isLowPower ? 'animate-pulse' : 'animate-spin-slow'}`} />
                 </div>
              </div>
              <h3 className="text-2xl font-black text-[#e9edef] tracking-tight mb-2">Analyzing Ecosystem Vectors</h3>
              <p className="text-[#8696a0] font-bold">Scanning active squads requiring {searchRole} expertise...</p>
            </motion.div>
          )}

          {hasSearched && !isSearching && (
            <motion.div
              key="results"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-6 w-full"
            >
              <motion.div variants={itemVariants} className="flex items-center justify-between border-b border-[#202c33]/60 pb-4">
                 <h3 className="text-xl font-black text-[#e9edef] flex items-center gap-3">
                    <MapPin className="text-[#00a884]" size={20} />
                    {recommendedTeams.length} Matches Found for "{searchRole}"
                 </h3>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedTeams.map((team) => (
                  <motion.div key={team.id} variants={itemVariants} className={`bg-[#111b21]/90 ${isLowPower ? '' : 'backdrop-blur-md'} rounded-3xl border-[1.5px] border-[#202c33] shadow-lg p-6 relative overflow-hidden group hover:border-[#00a884]/40 transition-colors flex flex-col h-full`}>
                    
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h4 className="text-xl font-black text-[#e9edef] mb-1">{team.name}</h4>
                        <div className="flex items-center gap-2 text-xs text-[#8696a0] font-bold tracking-wide uppercase">
                           <div className="w-5 h-5 rounded-full bg-[#2a3942] flex items-center justify-center text-[8px] text-white">
                              {team.leader.initials}
                           </div>
                           Led by {team.leader.name}
                        </div>
                        <div className="flex items-center gap-1.5 text-[9px] text-[#00a884] font-black mt-2 uppercase tracking-widest">
                           <MapPin size={12} /> Veer Surendra Sai University of Technology
                        </div>
                      </div>
                      <div className="bg-[#2a3942] px-3 py-1.5 rounded-xl border border-[#202c33] flex items-center gap-2 text-xs font-bold text-[#e9edef]">
                         <UsersRound size={14} className="text-[#00a884]" /> {team.filled}/{team.capacity}
                      </div>
                    </div>

                    <p className="text-sm text-[#8696a0] font-bold leading-relaxed mb-6 line-clamp-3">
                      {team.description}
                    </p>

                    <div className="mb-6 flex-1">
                       <p className="text-[10px] text-[#00a884] font-black tracking-widest uppercase mb-2">Actively Seeking</p>
                       <div className="flex flex-wrap gap-2">
                          {team.missingVectors.map((vector, i) => (
                            <span key={i} className={`px-2.5 py-1 rounded border text-[10px] font-black uppercase ${vector.toLowerCase().includes(searchRole.toLowerCase()) ? 'bg-[#00a884]/15 border-[#00a884]/40 text-[#00a884]' : 'bg-[#2a3942] border-[#202c33] text-[#8696a0]'}`}>
                              {vector}
                            </span>
                          ))}
                       </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[#202c33]/50">
                       {appliedTeams.includes(team.id) ? (
                         <div className="flex-1 py-3 bg-[#00a884]/10 border border-[#00a884]/30 rounded-xl flex items-center justify-center gap-2 text-[#00a884] font-black text-sm uppercase tracking-widest transition-all">
                            <CheckCircle2 size={18} /> Request Sent
                         </div>
                       ) : (
                         <button 
                           onClick={() => handleApply(team.id)}
                           className="flex-1 py-3 bg-[#00a884] hover:bg-[#00b08a] text-white rounded-xl flex items-center justify-center gap-2 font-black text-sm uppercase tracking-widest transition-all active:scale-95 shadow-md"
                         >
                            <Send size={16} /> Apply
                         </button>
                       )}
                       
                       <button 
                          onClick={() => onNavigate('messages', {
                            id: `dm-${team.id}`,
                            name: `Leader: ${team.leader.name} (${team.name})`,
                            avatar: team.leader.initials,
                            type: 'dm'
                          })}
                          className="w-12 h-12 bg-[#2a3942] hover:bg-[#202c33] border border-[#202c33] hover:border-[#00a884]/50 rounded-xl flex items-center justify-center text-[#e9edef] transition-all active:scale-95 group/msg"
                          title="Communicate with Leader"
                       >
                         <MessageCircle size={20} className="group-hover/msg:text-[#00a884] transition-colors" />
                       </button>
                    </div>

                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
