import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Users, Zap, PlusCircle, Search } from 'lucide-react';
import { usePerformance } from '../hooks/usePerformance';

export default function HomeDashboard({ onNavigate }) {
  const { isLowPower } = usePerformance();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: isLowPower ? 0.05 : 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="p-4 md:p-8 lg:p-10 w-full max-w-[1400px] mx-auto min-h-full flex flex-col relative z-10 pb-20 gap-8"
    >
      {/* Hero Welcome Banner */}
      <motion.div 
        variants={itemVariants} 
        className={`w-full bg-gradient-to-r from-[#005c4b] to-[#111b21] rounded-[2rem] p-6 md:p-8 relative overflow-hidden shadow-2xl border border-[#00a884]/20 flex flex-col justify-end min-h-[160px] md:min-h-[200px]`}
      >
         {!isLowPower && <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>}
         {!isLowPower && <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#00a884]/20 rounded-full blur-[80px] pointer-events-none transform translate-x-1/3 -translate-y-1/3"></div>}
         
         <div className="relative z-10 w-full max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: isLowPower ? 10 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: isLowPower ? 0.1 : 0.2 }}
            >
               <span className={`inline-block px-2.5 py-1 bg-[#00a884]/20 border border-[#00a884]/50 text-[#00a884] rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-3 ${isLowPower ? '' : 'backdrop-blur-md'} shadow-sm`}>
                 System Initialized
               </span>
               <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-2 leading-tight drop-shadow-md">
                 Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-white">Samitesh</span>.
               </h2>
               <p className="text-[#e9edef]/80 text-sm md:text-base font-medium tracking-wide max-w-lg">
                 The ML Engine has identified 12 high-synergy squad matches based on your latest neural vectors.
               </p>
            </motion.div>
         </div>
      </motion.div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="bg-[#111b21] border-[1.5px] border-[#202c33] hover:border-[#8696a0]/50 rounded-2xl p-4 md:p-5 flex items-center gap-4 transition-colors shadow-sm group">
          <div className="p-3 bg-blue-500/10 rounded-[14px] text-blue-500 group-hover:bg-blue-500/20 transition-colors"><Users size={22} /></div>
          <div>
            <p className="text-[10px] text-[#8696a0] font-black uppercase tracking-widest mb-0.5">Members Online</p>
            <h4 className="text-2xl font-black text-[#e9edef] tracking-tight">2,481</h4>
          </div>
        </motion.div>
        
        <motion.div variants={itemVariants} className="bg-[#111b21] border-[1.5px] border-[#202c33] hover:border-[#8696a0]/50 rounded-2xl p-4 md:p-5 flex items-center gap-4 transition-colors shadow-sm group">
          <div className="p-3 bg-purple-500/10 rounded-[14px] text-purple-500 group-hover:bg-purple-500/20 transition-colors"><Activity size={22} /></div>
          <div>
            <p className="text-[10px] text-[#8696a0] font-black uppercase tracking-widest mb-0.5">Teams Active</p>
            <h4 className="text-2xl font-black text-[#e9edef] tracking-tight">142</h4>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-[#111b21] border-[1.5px] border-[#202c33] hover:border-[#00a884]/60 rounded-2xl p-4 md:p-5 flex items-center gap-4 transition-colors shadow-[0_0_15px_rgba(0,168,132,0.05)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#00a884]/10 rounded-full blur-2xl pointer-events-none group-hover:bg-[#00a884]/20 transition-colors"></div>
          <div className="p-3 bg-[#00a884]/15 rounded-[14px] text-[#00a884]"><Zap size={22} className="drop-shadow-[0_0_8px_rgba(0,168,132,0.5)]" /></div>
          <div className="relative z-10">
            <p className="text-[10px] text-[#8696a0] font-black uppercase tracking-widest mb-0.5">Your Synergy</p>
            <h4 className="text-2xl font-black text-[#00a884] drop-shadow-sm tracking-tight">94%</h4>
          </div>
        </motion.div>
      </div>

      {/* Main Action Hub */}
      <motion.div variants={itemVariants} className="mt-2">
        <h3 className="text-lg font-black text-[#e9edef] mb-4 flex items-center gap-2 tracking-tight">
          <Zap size={18} className="text-[#00a884]" /> Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.button 
            onClick={() => onNavigate('squad')}
            whileHover={isLowPower ? {} : { y: -3, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className={`bg-[#111b21]/80 ${isLowPower ? '' : 'backdrop-blur-xl'} border border-[#202c33] hover:border-[#00a884]/60 rounded-3xl p-6 flex flex-col transition-all group text-left relative overflow-hidden shadow-sm h-full`}
          >
            {!isLowPower && (
              <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 group-hover:-rotate-12 duration-500">
                <PlusCircle size={120} className="text-[#00a884]" />
              </div>
            )}
            <div className="p-3 bg-[#202c33]/80 rounded-xl w-max mb-5 group-hover:bg-[#00a884]/20 transition-colors border border-[#2a3942] group-hover:border-[#00a884]/40 relative z-10">
              <PlusCircle size={24} className="text-[#e9edef] group-hover:text-[#00a884] drop-shadow-sm transition-colors" />
            </div>
            <h3 className="text-lg font-black text-[#e9edef] mb-2 group-hover:text-[#00a884] transition-colors relative z-10 tracking-tight">Forge a Squad</h3>
            <p className="text-[#8696a0] text-sm relative z-10 max-w-sm leading-relaxed font-medium">
              Initialize a project environment and automatically recruit missing vectors.
            </p>
          </motion.button>

          <motion.button 
            onClick={() => onNavigate('discovery')}
            whileHover={isLowPower ? {} : { y: -3, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className={`bg-[#111b21]/80 ${isLowPower ? '' : 'backdrop-blur-xl'} border border-[#202c33] hover:border-[#00a884]/60 rounded-3xl p-6 flex flex-col transition-all group text-left relative overflow-hidden shadow-sm h-full`}
          >
            {!isLowPower && (
              <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 group-hover:rotate-12 duration-500">
                <Search size={120} className="text-[#00a884]" />
              </div>
            )}
            <div className="p-3 bg-[#202c33]/80 rounded-xl w-max mb-5 group-hover:bg-[#00a884]/20 transition-colors border border-[#2a3942] group-hover:border-[#00a884]/40 relative z-10">
              <Search size={24} className="text-[#e9edef] group-hover:text-[#00a884] drop-shadow-sm transition-colors" />
            </div>
            <h3 className="text-lg font-black text-[#e9edef] mb-2 group-hover:text-[#00a884] transition-colors relative z-10 tracking-tight">Discover Opportunities</h3>
            <p className="text-[#8696a0] text-sm relative z-10 max-w-sm leading-relaxed font-medium">
              Scan the ecosystem for squads actively hunting for your specific capabilities.
            </p>
          </motion.button>
        </div>
      </motion.div>

      {/* Footer System Pulse */}
      <motion.div variants={itemVariants} className={`mt-8 bg-[#111b21]/60 ${isLowPower ? '' : 'backdrop-blur-sm'} border border-[#202c33]/40 rounded-full p-3 flex items-center justify-between shadow-sm`}>
        <div className="flex items-center gap-4">
          <div className="relative flex items-center justify-center w-3 h-3 ml-2">
            <span className={`absolute w-full h-full bg-[#00a884] rounded-full ${isLowPower ? 'animate-pulse' : 'animate-ping'} opacity-75`}></span>
            <span className="relative w-2.5 h-2.5 bg-[#00a884] rounded-full shadow-[0_0_10px_#00a884]"></span>
          </div>
          <span className="text-[10px] text-[#8696a0] font-bold uppercase tracking-widest pr-4">Uplink Stable - Encrypted Vector Transmission Online</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
