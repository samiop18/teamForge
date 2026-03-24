import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Users, Compass, Sliders, MessageCircle, Menu, X, Cpu, LogOut } from 'lucide-react';
import { usePerformance } from '../hooks/usePerformance';
import HomeDashboard from './HomeDashboard';
import ProfileCalibration from './ProfileCalibration';
import MySquadView from './MySquadView';
import DiscoveryView from './DiscoveryView';
import MessagesView from './MessagesView';

const NAVIGATION = [
  { id: 'home', label: 'Home/Feed', icon: Home },
  { id: 'squad', label: 'My Squads', icon: Users },
  { id: 'discovery', label: 'Discovery', icon: Compass },
  { id: 'messages', label: 'Messages', icon: MessageCircle },
];

export default function DashboardLayout() {
  const [activeNav, setActiveNav] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navParams, setNavParams] = useState(null);
  const { isLowPower } = usePerformance();

  const handleNavigate = (path, params = null) => {
    setActiveNav(path);
    setNavParams(params);
  };

  const renderContent = () => {
    switch(activeNav) {
      case 'home':
        return <HomeDashboard onNavigate={handleNavigate} />;
      case 'profile':
        return <ProfileCalibration />;
      case 'squad':
        return <MySquadView onNavigate={handleNavigate} />;
      case 'discovery':
        return <DiscoveryView onNavigate={handleNavigate} />;
      case 'messages':
        return <MessagesView initialTarget={navParams} />;
      default:
        return (
          <div className="flex-1 flex flex-col items-center justify-center h-full text-[#8696a0] p-6 text-center">
            <h2 className="text-3xl font-bold text-[#e9edef] mb-3">{NAVIGATION.find(n => n.id === activeNav)?.label}</h2>
            <p className="max-w-md text-lg">This module is currently being forged. <br/>Checkout Home/Feed in the meantime.</p>
          </div>
        );
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full w-full">
      {/* Desktop Logo Area */}
      <div className="hidden md:flex items-center gap-4 px-8 py-8 mb-6 border-b border-[#202c33]/40">
        <div className="p-2.5 bg-[#111b21] border border-[#202c33] rounded-xl shadow-inner">
          <Cpu size={28} className="text-[#00a884] drop-shadow-[0_0_10px_rgba(0,168,132,0.8)]" />
        </div>
        <span className="text-2xl font-black text-[#e9edef] tracking-tighter">TeamForge</span>
      </div>

      {/* Navigation Links */}
      <div className="flex flex-col gap-2 w-full mt-6 md:mt-0 px-4 flex-1">
        {NAVIGATION.map((item) => {
          const isActive = activeNav === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => {
                handleNavigate(item.id);
                setMobileMenuOpen(false);
              }}
              className={`relative flex items-center gap-4 w-full px-5 py-4 rounded-xl transition-all group outline-none ${
                isActive ? 'bg-[#111b21] text-white shadow-md border border-[#202c33]/50' : 'text-[#8696a0] hover:bg-[#111b21]/50 hover:text-[#e9edef] border border-transparent'
              }`}
            >
              {/* Active Strip */}
              {isActive && (
                <motion.div 
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-[#00a884] rounded-r-md shadow-[0_0_12px_#00a884]"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              
              <Icon size={22} className={isActive ? 'text-[#00a884] drop-shadow-[0_0_8px_rgba(0,168,132,0.6)]' : 'group-hover:scale-110 transition-transform'} />
              <span className="text-[15px] font-bold tracking-wide">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom Profile Area */}
      <div 
        onClick={() => {
          setActiveNav('profile');
          setMobileMenuOpen(false);
        }}
        className="mt-auto border-t border-[#202c33]/60 p-6 flex flex-col gap-4 bg-[#0a1014] cursor-pointer hover:bg-[#111b21] transition-colors group"
      >
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className={`w-12 h-12 rounded-full border-2 shadow-[0_0_10px_rgba(0,168,132,0.2)] flex items-center justify-center text-[#e9edef] font-bold cursor-pointer transition-colors overflow-hidden ${activeNav === 'profile' ? 'border-[#00a884] bg-[#2a3942]' : 'border-[#202c33] bg-[#111b21] group-hover:border-[#00a884] group-hover:bg-[#2a3942]'}`}>
               <img src="/samitesh_avatar.jpg" alt="Samitesh Panda" className="w-full h-full object-cover" />
            </div>
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-[#00a884] border-2 border-[#0a1014]"></span>
          </div>
          <div className="flex-1 text-left">
            <p className={`text-base font-bold transition-colors ${activeNav === 'profile' ? 'text-[#00a884]' : 'text-[#e9edef] group-hover:text-[#00a884]'}`}>Samitesh Panda</p>
            <p className="text-[10px] text-[#00a884] font-black tracking-widest uppercase">Available</p>
          </div>
          <button 
            className="text-[#8696a0] hover:text-[#e9edef] transition-colors p-2 z-10" 
            title="Log out"
            onClick={(e) => { e.stopPropagation(); /* Map to log out logic */ }}
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-full w-full bg-[#0b141a] overflow-hidden relative">
      
      {/* Mobile Header / Hamburger */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-[#111b21] border-b border-[#202c33] z-[60] flex items-center justify-between px-6 shadow-md">
        <div className="flex items-center gap-3">
          <Cpu size={24} className="text-[#00a884]" />
          <span className="font-bold text-[#e9edef] text-xl tracking-tight">TeamForge</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-[#8696a0] hover:text-white transition-colors">
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Desktop Sidebar Fixed */}
      <nav className="hidden md:flex w-72 lg:w-80 bg-[#070d10] border-r border-[#202c33]/60 flex-col h-full z-40 relative shadow-2xl">
        <SidebarContent />
      </nav>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <React.Fragment>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className={`md:hidden fixed inset-0 bg-[#0b141a]/80 ${isLowPower ? '' : 'backdrop-blur-sm'} z-40`}
            />
            <motion.nav 
               initial={{ x: "-100%" }}
               animate={{ x: 0 }}
               exit={{ x: "-100%" }}
               transition={isLowPower ? { duration: 0.3 } : { type: "spring", stiffness: 300, damping: 30 }}
               className="md:hidden fixed inset-y-0 left-0 w-[280px] bg-[#070d10] border-r border-[#202c33] flex flex-col h-full z-50 pt-16 shadow-[20px_0_40px_rgba(0,0,0,0.5)]"
             >
                <SidebarContent />
             </motion.nav>
          </React.Fragment>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden w-full pt-16 md:pt-0 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNav}
            initial={isLowPower ? { opacity: 0, y: 10 } : { opacity: 0, y: 20, scale: 0.98, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={isLowPower ? { opacity: 0, y: -10 } : { opacity: 0, y: -20, scale: 0.98, filter: 'blur(5px)' }}
            transition={{ duration: isLowPower ? 0.2 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-full flex flex-col"
          >
             {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
