import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Atom, CheckCircle2 } from 'lucide-react';

const MESSAGES = [
  "Step 1: Vectorizing participant skill matrices...",
  "Step 2: Initializing K-Means Clustering algorithm...",
  "Step 3: Optimizing for domain coverage and role balance...",
  "Step 4: Minimizing skill overlaps in Alpha Squad...",
  "Finalizing team compositions for VSSUT Hackathon..."
];

export default function Processing({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    // Progress Bar: 0 to 100 over 6 seconds.
    const duration = 6000;
    const intervalTime = 60;
    const increment = 100 / (duration / intervalTime);

    const progressTimer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return p + increment;
      });
    }, intervalTime);

    return () => clearInterval(progressTimer);
  }, []);

  useEffect(() => {
    // Messages: Cycle every 1.2 seconds (5 messages = 6 seconds perfectly aligned)
    const msgTimer = setInterval(() => {
      setMessageIndex(prev => {
        if (prev < MESSAGES.length - 1) return prev + 1;
        return prev;
      });
    }, 1200);

    return () => clearInterval(msgTimer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      setIsSuccess(true);
      // Wait for success animation then trigger complete
      const finishTimer = setTimeout(() => {
        if (onComplete) onComplete();
      }, 2000);
      return () => clearTimeout(finishTimer);
    }
  }, [progress, onComplete]);

  // Data Particles
  // Static array so it doesn't cause hydration or endless re-renders of the random numbers
  const [particles] = useState(() => 
    Array.from({ length: 24 }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 300 + Math.random() * 200;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        delay: Math.random() * 2,
        duration: 1 + Math.random() * 1.5,
      };
    })
  );

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center justify-center p-6 h-full min-h-[500px]"
    >
      {/* Doodle Pattern strictly for this card */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.05] z-0 rounded-3xl overflow-hidden" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` 
        }}
      />
      
      <div className="bg-[#111b21] border border-[#202c33] rounded-3xl p-10 md:p-14 shadow-2xl w-full max-w-2xl relative z-10 flex flex-col items-center overflow-hidden">
        
        {/* Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute top-1/2 left-1/2 w-2 h-2 bg-[#00a884] rounded-full shadow-[0_0_8px_#00a884]"
              style={{ transform: 'translate(-50%, -50%)' }}
              initial={{ x: p.x, y: p.y, opacity: 0, scale: 0 }}
              animate={{ x: "-50%", y: "-50%", opacity: [0, 1, 0], scale: [0, 1, 0] }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Neural Centerpiece */}
        <div className="relative mb-12 flex justify-center items-center h-56 w-56">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div 
                key="processing"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                className="relative flex justify-center items-center w-full h-full"
              >
                {/* 3 Rotating dashed borders */}
                <motion.div 
                  className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-[#00a884] opacity-30"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                  className="absolute inset-6 rounded-full border border-dashed border-[#00a884] opacity-50"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                <motion.div 
                  className="absolute inset-12 rounded-full border-2 border-dashed border-[#00a884] opacity-70"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                />
                
                {/* Central Glow and Icon */}
                <motion.div 
                  className="absolute w-20 h-20 bg-[#00a884] rounded-full blur-xl"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.7, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <Atom size={64} className="text-[#00a884] drop-shadow-[0_0_12px_rgba(0,168,132,1)] relative z-10" />
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="relative flex justify-center items-center w-full h-full"
              >
                <motion.div 
                  className="absolute w-32 h-32 bg-[#00a884] rounded-full blur-2xl opacity-40"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <CheckCircle2 size={100} className="text-[#00a884] drop-shadow-[0_0_20px_rgba(0,168,132,1)] relative z-10" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Console Logs */}
        <div className="w-full bg-[#0b141a] rounded-xl border border-[#202c33] p-5 h-28 flex flex-col justify-center shadow-inner relative z-10 font-mono">
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.div
                key={messageIndex}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="text-[#00a884] text-sm md:text-base tracking-widest flex flex-col"
              >
                <div className="text-xs text-[#8696a0] mb-2 uppercase tracking-[0.2em] font-bold border-b border-[#202c33] pb-2">
                  System.Log()
                </div>
                <div className="flex items-center">
                  <span className="mr-3 text-[#8696a0]">&gt;</span>
                  {MESSAGES[messageIndex]}
                  <motion.span 
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="ml-2 w-2 h-4 bg-[#00a884] inline-block align-middle shadow-[0_0_5px_#00a884]"
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="done"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-[#00a884] text-lg font-bold tracking-widest flex w-full justify-center text-center uppercase drop-shadow-[0_0_5px_#00a884]"
              >
                Forge Complete.<br/>Squad Assembled.
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="w-full mt-12 relative z-10">
          <div className="flex justify-between text-xs font-bold text-[#8696a0] mb-3 px-1 tracking-[0.1em]">
            <span>FORGING_SQUAD_DATA</span>
            <span className="text-[#00a884]">{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-2 bg-[#0b141a] rounded-full overflow-hidden shadow-inner border border-[#202c33]">
            <motion.div 
              className="h-full bg-gradient-to-r from-teal-500 via-[#00a884] to-[#4ade80]"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.06 }} 
              style={{
                boxShadow: "0 0 10px 2px rgba(0, 168, 132, 0.6)"
              }}
            />
          </div>
        </div>

      </div>
    </motion.div>
  );
}
