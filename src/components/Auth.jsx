import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Github, X } from 'lucide-react';
import { usePerformance } from '../hooks/usePerformance';

export default function Auth({ onLogin }) {
  const { isLowPower } = usePerformance();
  const [isLogin, setIsLogin] = useState(true);
  const [showAuthCard, setShowAuthCard] = useState(false);
  const [isHoveringCTA, setIsHoveringCTA] = useState(false);

  // Neural network connections (abstract blobs/lines)
  const neuralNodes = [
    { id: 1, cx: '20%', cy: '30%', r: 150, delay: 0 },
    { id: 2, cx: '80%', cy: '40%', r: 200, delay: 2 },
    { id: 3, cx: '50%', cy: '80%', r: 180, delay: 4 },
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 relative z-10 overflow-hidden bg-gradient-to-br from-[#0b141a] to-[#111b21]">

      {/* Animated Neural Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {!isLowPower && neuralNodes.map((node) => (
          <motion.div
            key={node.id}
            className="absolute rounded-full filter blur-[100px]"
            style={{
              left: node.cx,
              top: node.cy,
              width: node.r * 2,
              height: node.r * 2,
              backgroundColor: '#00a884',
              transform: 'translate(-50%, -50%)',
            }}
            animate={{
              rotate: 360,
              scale: isHoveringCTA ? [1.1, 1.3, 1.1] : [1, 1.1, 1],
              opacity: isHoveringCTA ? 0.35 : 0.15,
            }}
            transition={{
              rotate: { duration: 40 + node.delay * 10, repeat: Infinity, ease: "linear" },
              scale: { duration: 10, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 1.5, ease: "easeInOut" },
            }}
          />
        ))}

        {/* Simplified background for low power */}
        {isLowPower && (
          <div className="absolute inset-0 bg-[#00a884]/5" />
        )}

        {/* SVG connecting lines simulating neural net */}
        {!isLowPower && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <motion.line
              x1="20%" y1="30%" x2="50%" y2="80%"
              stroke="#00a884" strokeWidth="2" strokeDasharray="8 8"
              animate={{ strokeDashoffset: [0, 100], opacity: isHoveringCTA ? 0.4 : 0.1 }}
              transition={{ strokeDashoffset: { duration: 20, repeat: Infinity, ease: "linear" }, opacity: { duration: 1.5 } }}
            />
            <motion.line
              x1="80%" y1="40%" x2="50%" y2="80%"
              stroke="#00a884" strokeWidth="2" strokeDasharray="8 8"
              animate={{ strokeDashoffset: [0, -100], opacity: isHoveringCTA ? 0.4 : 0.1 }}
              transition={{ strokeDashoffset: { duration: 25, repeat: Infinity, ease: "linear" }, opacity: { duration: 1.5 } }}
            />
            <motion.line
              x1="20%" y1="30%" x2="80%" y2="40%"
              stroke="#00a884" strokeWidth="2" strokeDasharray="8 8"
              animate={{ strokeDashoffset: [0, 100], opacity: isHoveringCTA ? 0.4 : 0.1 }}
              transition={{ strokeDashoffset: { duration: 30, repeat: Infinity, ease: "linear" }, opacity: { duration: 1.5 } }}
            />
          </svg>
        )}
      </div>

      {/* Broad Hero Section */}
      <motion.div
        className={`relative z-20 flex flex-col items-center justify-center text-center max-w-5xl mx-auto w-full transition-all duration-700 h-full flex-1 mb-10 ${showAuthCard ? 'opacity-0 pointer-events-none scale-[0.9] blur-xl' : 'opacity-100 scale-100 blur-0'
          }`}
      >
        {/* Centered Logo */}
        <motion.div
          initial={isLowPower ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-row items-center gap-4 z-30 pointer-events-none mb-10"
        >
          <div className={`p-2 border border-[#202c33] rounded-xl flex items-center justify-center shadow-lg bg-[#0b141a]/60 ${isLowPower ? '' : 'backdrop-blur-md'}`}>
            <Cpu size={24} className="text-[#00a884] drop-shadow-sm" />
          </div>
          <span className="text-2xl font-black tracking-widest text-[#e9edef] uppercase">TeamForge</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-6xl lg:text-7xl font-black text-[#e9edef] tracking-tight leading-tight mb-6"
        >
          Assemble your <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00a884] via-teal-300 to-[#00a884] drop-shadow-[0_0_15px_rgba(0,168,132,0.4)] bg-[length:200%_auto] animate-gradient">
            ultimate squad.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="text-lg md:text-xl text-[#8696a0] max-w-xl mx-auto leading-relaxed mb-10 font-medium"
        >
          Find your optimal engineering team
        </motion.p>

        <motion.div
          initial={isLowPower ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center gap-6 w-full"
        >
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full">
            <button
              onMouseEnter={() => setIsHoveringCTA(true)}
              onMouseLeave={() => setIsHoveringCTA(false)}
              onClick={() => { setIsLogin(false); setShowAuthCard(true); }}
              className={`group px-8 py-3.5 rounded-[2rem] font-bold text-base md:text-lg border border-[#202c33] bg-[#0b141a]/50 ${isLowPower ? '' : 'backdrop-blur-md'} transition-all hover:border-[#00a884]/60 hover:bg-[#00a884]/5 hover:shadow-[0_0_15px_rgba(0,168,132,0.15)] active:scale-95 w-full sm:w-auto`}
            >
              <span className="text-[#8696a0] group-hover:text-white transition-colors duration-300">
                Explore Teams
              </span>
            </button>

            <button
              onMouseEnter={() => setIsHoveringCTA(true)}
              onMouseLeave={() => setIsHoveringCTA(false)}
              onClick={() => { setIsLogin(true); setShowAuthCard(true); }}
              className="px-8 py-3.5 rounded-[2rem] font-bold text-base md:text-lg bg-[#00a884] border border-[#00a884] text-white transition-all shadow-[0_4px_20px_rgba(0,168,132,0.4)] hover:bg-[#00b08a] hover:border-[#00b08a] active:scale-95 w-full sm:w-auto"
            >
              Initialize Node
            </button>
          </div>
          <div className="flex flex-row items-center justify-center opacity-70 mt-4">
            <div className="flex -space-x-2 mr-3">
              <div className="w-8 h-8 rounded-full border-2 border-[#0b141a] bg-indigo-500 shadow-sm relative z-30"></div>
              <div className="w-8 h-8 rounded-full border-2 border-[#0b141a] bg-rose-500 shadow-sm relative z-20"></div>
              <div className="w-8 h-8 rounded-full border-2 border-[#0b141a] bg-emerald-500 shadow-sm relative z-10"></div>
            </div>
            <p className="text-xs font-bold text-[#8696a0]">Over 42,000 vectors analyzing</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Pop-Down Auth Card */}
      <AnimatePresence>
        {showAuthCard && (
          <motion.div
            initial={{ opacity: 0, y: -200, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -100, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="absolute top-28 left-1/2 transform -translate-x-1/2 z-30 w-full max-w-[420px] px-6"
          >
            <div className="bg-[#111b21]/95 backdrop-blur-3xl rounded-[2rem] shadow-[0_30px_80px_rgba(0,0,0,0.8)] border-[1.5px] border-[#202c33] p-8 md:p-10 relative overflow-hidden">

              {/* Close Button */}
              <button
                onClick={() => setShowAuthCard(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-[#0b141a]/60 text-[#8696a0] hover:text-[#e9edef] hover:bg-[#202c33] transition-colors z-20 focus:outline-none"
              >
                <X size={20} />
              </button>

              {/* Decorative subtle neural glow top left of card */}
              {!isLowPower && <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#00a884]/10 rounded-full blur-3xl pointer-events-none"></div>}

              {/* Sliding Segment Control */}
              <div className={`relative flex bg-[#2a3942]/80 ${isLowPower ? '' : 'backdrop-blur-md'} rounded-full p-1.5 mb-10 border border-[#202c33]/50 shadow-inner mt-4`}>
                <motion.div
                  className="absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-[#00a884] rounded-full shadow-[0_2px_10px_rgba(0,168,132,0.5)]"
                  initial={false}
                  animate={{ left: isLogin ? '6px' : 'calc(50% + 2px)' }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
                <button
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-2.5 text-sm font-bold z-10 transition-colors focus:outline-none ${isLogin ? 'text-white' : 'text-[#8696a0] hover:text-[#e9edef]'}`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-2.5 text-sm font-bold z-10 transition-colors focus:outline-none ${!isLogin ? 'text-white' : 'text-[#8696a0] hover:text-[#e9edef]'}`}
                >
                  Register
                </button>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); onLogin(); }} className="space-y-6 relative z-10">
                <AnimatePresence mode="popLayout">
                  {!isLogin && (
                    <motion.div
                      key="fullname"
                      initial={{ opacity: 0, height: 0, scale: 0.95 }}
                      animate={{ opacity: 1, height: 'auto', scale: 1 }}
                      exit={{ opacity: 0, height: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-1.5 overflow-hidden"
                    >
                      <label className="text-[10px] font-black text-[#8696a0] uppercase tracking-widest pl-1">Full Name</label>
                      <input
                        type="text"
                        autoComplete="name"
                        className="w-full bg-transparent text-[#e9edef] px-2 py-2 border-b-2 border-[#202c33] focus:border-[#00a884] focus:bg-[#0b141a]/40 focus:rounded-t-md focus:outline-none transition-all text-lg font-semibold"
                        placeholder="Samitesh Panda"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-[#8696a0] uppercase tracking-widest pl-1">Email</label>
                  <input
                    type="email"
                    autoComplete="email"
                    className="w-full bg-transparent text-[#e9edef] px-2 py-2 border-b-2 border-[#202c33] focus:border-[#00a884] focus:bg-[#0b141a]/40 focus:rounded-t-md focus:outline-none transition-all text-lg font-semibold"
                    placeholder="you@email.com"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-[#8696a0] uppercase tracking-widest pl-1">Password</label>
                  <input
                    type="password"
                    autoComplete="current-password"
                    className="w-full bg-transparent text-[#e9edef] px-2 py-2 border-b-2 border-[#202c33] focus:border-[#00a884] focus:bg-[#0b141a]/40 focus:rounded-t-md focus:outline-none transition-all font-mono text-lg tracking-[0.25em]"
                    placeholder="••••••••"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#00a884] text-white font-bold py-4 rounded-full mt-6 shadow-[0_4px_20px_rgba(0,168,132,0.4)] hover:bg-[#00b08a] hover:shadow-[0_6px_25px_rgba(0,168,132,0.6)] transition-all active:scale-95 text-lg"
                >
                  Enter the Forge
                </button>
              </form>

              <div className="mt-8 flex items-center gap-4 relative z-10">
                <div className="flex-1 border-t border-[#202c33]"></div>
                <span className="text-[10px] text-[#8696a0] font-black uppercase tracking-widest">Or connect with</span>
                <div className="flex-1 border-t border-[#202c33]"></div>
              </div>

              <div className="mt-6 flex flex-col gap-3 relative z-10">
                <button
                  type="button"
                  onClick={onLogin}
                  className="w-full bg-transparent border-[1.5px] border-[#202c33] hover:border-[#8696a0]/50 hover:bg-[#202c33]/30 text-[#8696a0] hover:text-[#e9edef] font-bold py-3.5 rounded-full transition-all flex items-center justify-center gap-3 active:scale-95 group focus:outline-none focus:border-[#00a884]"
                >
                  <Github size={20} className="text-[#8696a0] group-hover:text-white transition-colors" />
                  GitHub
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
