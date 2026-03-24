import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Search } from 'lucide-react';

export default function ActionHub({ onSelectAction }) {
  
  const cardVariants = {
    rest: { y: 0, scale: 1, boxShadow: '0 0 0 rgba(0,0,0,0)', borderColor: '#202c33' },
    hover: { 
      y: -8, 
      scale: 1.02,
      boxShadow: '0 15px 35px -10px rgba(0,168,132,0.25)',
      borderColor: '#00a884',
      transition: { type: 'spring', stiffness: 300, damping: 20 }
    }
  };

  const iconVariants = {
    rest: { color: '#8696a0', scale: 1 },
    hover: { color: '#00a884', scale: 1.1, filter: 'drop-shadow(0 0 8px rgba(0,168,132,0.5))' }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full max-w-5xl mx-auto relative z-10 p-6 flex flex-col items-center justify-center h-full min-h-[60vh] mt-10 md:mt-0"
    >
      <div className="text-center mb-14 md:mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-bold text-[#e9edef] mb-4 tracking-tight"
        >
          Select Your Vector
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[#8696a0] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
        >
          Are you assembling a squad of top-tier talent, or looking for the perfect team to amplify your skills?
        </motion.p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 w-full justify-center px-2 md:px-8">
        
        {/* Card A: Forge a New Squad (Recruiter) */}
        <motion.button 
          onClick={() => onSelectAction('forge')}
          variants={cardVariants}
          initial="rest"
          whileHover="hover"
          whileTap={{ scale: 0.98 }}
          className="flex-1 bg-[#111b21] border-2 rounded-[2rem] p-10 md:p-14 flex flex-col items-center text-center transition-colors group relative overflow-hidden focus:outline-none"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#00a884]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <motion.div variants={iconVariants} className="mb-8 p-6 rounded-full bg-[#2a3942] group-hover:bg-[#111b21] border border-transparent group-hover:border-[#00a884]/30 transition-colors z-10">
            <UserPlus size={56} strokeWidth={1.5} />
          </motion.div>
          <h3 className="text-2xl md:text-3xl font-bold text-[#e9edef] mb-4 group-hover:text-[#00a884] transition-colors z-10 tracking-tight">
            Forge a New Squad
          </h3>
          <p className="text-[#8696a0] text-base md:text-lg leading-relaxed z-10">
            Take the lead. Build your ultimate hackathon team piece by piece using our ML compatibility engine.
          </p>
        </motion.button>

        {/* Card B: Find My Synergy (Applicant) */}
        <motion.button 
          onClick={() => onSelectAction('join')}
          variants={cardVariants}
          initial="rest"
          whileHover="hover"
          whileTap={{ scale: 0.98 }}
          className="flex-1 bg-[#111b21] border-2 rounded-[2rem] p-10 md:p-14 flex flex-col items-center text-center transition-colors group relative overflow-hidden focus:outline-none"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#00a884]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          
          <motion.div variants={iconVariants} className="mb-8 p-6 rounded-full bg-[#2a3942] group-hover:bg-[#111b21] border border-transparent group-hover:border-[#00a884]/30 transition-colors z-10">
            <Search size={56} strokeWidth={1.5} />
          </motion.div>
          <h3 className="text-2xl md:text-3xl font-bold text-[#e9edef] mb-4 group-hover:text-[#00a884] transition-colors z-10 tracking-tight">
            Find My Synergy
          </h3>
          <p className="text-[#8696a0] text-base md:text-lg leading-relaxed z-10">
            Offer your specialized skills. Let our algorithm match you into a squad where you're the perfect missing piece.
          </p>
        </motion.button>

      </div>
    </motion.div>
  );
}
