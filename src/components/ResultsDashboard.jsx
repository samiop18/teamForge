import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, User, Download, AlertTriangle } from 'lucide-react';

const mockTeams = [
  {
    id: 1,
    name: "Alpha Squad",
    synergy: 94,
    members: [
      { name: "Alex Chen", role: "Frontend" },
      { name: "Sarah Park", role: "Backend" },
      { name: "David Kim", role: "AI/ML" },
      { name: "Emma Wright", role: "DevOps" }
    ],
    missing: "UI/UX Designer",
    coverage: [25, 25, 0, 25, 25] // Frontend, Backend, UI/UX, AI/ML, DevOps
  },
  {
    id: 2,
    name: "Beta Core",
    synergy: 98,
    members: [
      { name: "Marcus Johnson", role: "Frontend" },
      { name: "Lisa Wong", role: "Backend" },
      { name: "James Smith", role: "UI/UX" },
      { name: "Priya Patel", role: "AI/ML" },
      { name: "Tom Baker", role: "DevOps" }
    ],
    missing: null,
    coverage: [20, 20, 20, 20, 20]
  },
  {
    id: 3,
    name: "Gamma Mesh",
    synergy: 91,
    members: [
      { name: "Isabella Garcia", role: "Frontend" },
      { name: "Liam Miller", role: "UI/UX" },
      { name: "Noah Davis", role: "AI/ML" },
      { name: "Sophia Wilson", role: "AI/ML" }
    ],
    missing: "Backend Developer",
    coverage: [25, 0, 25, 50, 0]
  },
  {
    id: 4,
    name: "Delta Force",
    synergy: 96,
    members: [
      { name: "Olivia Taylor", role: "Frontend" },
      { name: "William Moore", role: "Backend" },
      { name: "Mia Anderson", role: "UI/UX" },
      { name: "Benjamin Thomas", role: "DevOps" }
    ],
    missing: "AI/ML Engineer",
    coverage: [25, 25, 25, 0, 25]
  },
  {
    id: 5,
    name: "Epsilon Sync",
    synergy: 99,
    members: [
      { name: "Lucas Jackson", role: "Frontend" },
      { name: "Amelia White", role: "Backend" },
      { name: "Henry Harris", role: "UI/UX" },
      { name: "Charlotte Martin", role: "AI/ML" },
      { name: "Alexander Thompson", role: "DevOps" }
    ],
    missing: null,
    coverage: [20, 20, 20, 20, 20]
  },
  {
    id: 6,
    name: "Zeta Protocol",
    synergy: 89,
    members: [
      { name: "Sebastian Garcia", role: "Backend" },
      { name: "Avery Martinez", role: "Backend" },
      { name: "Evelyn Robinson", role: "AI/ML" },
      { name: "Jack Clark", role: "DevOps" }
    ],
    missing: "Frontend Developer",
    coverage: [0, 50, 0, 25, 25]
  }
];

// Circular Progress Ring Component
const SynergyRing = ({ score }) => {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-12 h-12">
      <svg className="transform -rotate-90 w-12 h-12">
        <circle 
          cx="24" cy="24" r={radius} 
          stroke="#202c33" strokeWidth="4" fill="transparent" 
        />
        <motion.circle 
          cx="24" cy="24" r={radius} 
          stroke="#00a884" strokeWidth="4" fill="transparent" 
          strokeDasharray={circumference} 
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute text-[10px] font-bold text-[#e9edef]">{score}%</span>
    </div>
  );
};

// Main Dashboard Component
export default function ResultsDashboard({ onReforge }) {

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 30 },
    show: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 24 }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative z-10 w-full max-w-7xl mx-auto flex flex-col px-6 md:px-12 h-full overflow-y-auto"
    >
      {/* Background Doodle - strictly applied behind elements here */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.05] z-0" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` 
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center mb-10 mt-8 gap-6">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#e9edef] tracking-tight">
            Squads Assembled
          </h2>
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-[#111b21] border border-[#00a884] text-[#00a884] px-4 py-1.5 rounded-full text-sm font-bold shadow-[0_0_10px_rgba(0,168,132,0.3)] flex items-center"
          >
            <span className="w-2 h-2 rounded-full bg-[#00a884] animate-pulse mr-2"></span>
            12 Teams Formed
          </motion.div>
        </div>

        <button 
          onClick={onReforge}
          className="flex items-center gap-2 bg-[#111b21] hover:bg-[#202c33] border border-[#202c33] text-[#e9edef] px-5 py-2.5 rounded-lg transition-all active:scale-95 group shadow-md z-10"
        >
          <RefreshCw size={18} className="text-[#8696a0] group-hover:text-[#00a884] group-hover:rotate-180 transition-transform duration-500" />
          <span className="font-medium group-hover:text-[#00a884] transition-colors">Re-Forge</span>
        </button>
      </div>

      {/* Grid Layout */}
      <div className="relative z-10 w-full pb-20 overflow-visible">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {mockTeams.map((team) => (
            <motion.div 
              key={team.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group bg-[#111b21] rounded-xl border-t-[3px] border-t-[#00a884] border border-[#202c33] hover:border-[#00a884] hover:shadow-[0_0_20px_rgba(0,168,132,0.15)] transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Card Header */}
              <div className="p-5 border-b border-[#202c33] flex justify-between items-center bg-[#0b141a]/50">
                <div>
                  <h3 className="text-xl font-bold text-[#e9edef]">{team.name}</h3>
                  <p className="text-xs font-mono text-[#8696a0] mt-1 uppercase tracking-wider">Synergy Matrix</p>
                </div>
                <SynergyRing score={team.synergy} />
              </div>

              {/* Members Body */}
              <div className="p-5 flex-1 flex flex-col gap-3 min-h-[160px]">
                {team.members.map((member, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#202c33] flex items-center justify-center text-[#8696a0]">
                        <User size={16} />
                      </div>
                      <span className="text-[#e9edef] font-medium text-sm">{member.name}</span>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-[#202c33] text-[#00a884] border border-[#00a884]/20 shadow-sm">
                      {member.role}
                    </span>
                  </div>
                ))}
              </div>

              {/* Alerts / Missing Piece */}
              <div className="px-5 pb-4 min-h-[48px] flex items-end">
                {team.missing ? (
                  <div className="flex items-center gap-2 text-[#ffbc00] bg-[#ffbc00]/10 px-3 py-2 rounded-lg border border-[#ffbc00]/20 w-full">
                    <AlertTriangle size={16} />
                    <span className="text-xs font-semibold">Suggested: Add {team.missing}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-[#00a884] bg-[#00a884]/10 px-3 py-2 rounded-lg border border-[#00a884]/20 w-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00a884]"></span>
                    <span className="text-xs font-semibold">Team Matrix Balanced</span>
                  </div>
                )}
              </div>

              {/* Coverage Bar & Export Footer */}
              <div className="px-5 py-4 border-t border-[#202c33] flex justify-between items-center bg-[#0b141a]/30">
                <div className="flex-1 mr-4">
                  <div className="text-[10px] uppercase text-[#8696a0] font-bold mb-1.5 tracking-wider">Skill Coverage</div>
                  <div className="w-full h-1.5 flex rounded-full overflow-hidden bg-[#202c33] gap-[1px]">
                    {team.coverage.map((width, i) => (
                      <motion.div 
                        key={i} 
                        className="h-full bg-gradient-to-r from-[#00a884] to-teal-400" 
                        style={{ width: `${width}%`, opacity: width > 0 ? 1 : 0 }} 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: width > 0 ? 1 : 0 }}
                        transition={{ delay: 0.8 + (i * 0.1) }}
                      />
                    ))}
                  </div>
                </div>
                <button 
                  title="Download Team Card"
                  className="w-8 h-8 rounded-lg bg-[#202c33] hover:bg-[#00a884] flex items-center justify-center text-[#8696a0] hover:text-[#111b21] transition-colors focus:ring-2 focus:ring-[#00a884] outline-none"
                >
                  <Download size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
