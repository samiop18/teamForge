import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Auth from './components/Auth';
import DashboardLayout from './components/DashboardLayout';
import { usePerformance } from './hooks/usePerformance';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { isLowPower } = usePerformance();

  return (
    <div className="h-screen w-full bg-[#0b141a] overflow-hidden relative font-sans text-[#e9edef] selection:bg-[#00a884] selection:text-white">
      {/* Background Doodle - Always present */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.05] z-0" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` 
        }}
      />
      
      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          <Auth key="auth" onLogin={() => setIsAuthenticated(true)} />
        ) : (
          <motion.div 
            key="dashboard"
            initial={isLowPower ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: isLowPower ? 1 : 1.05 }}
            transition={{ duration: isLowPower ? 0.3 : 0.6, ease: [0.22, 1, 0.36, 1] }} // Smooth custom bezier curve
            className="w-full h-full absolute inset-0 z-20 bg-[#0b141a]"
          >
            <DashboardLayout />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
