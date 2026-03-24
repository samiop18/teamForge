import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, CheckCircle, Github, Code, Save, Eye, Loader2, X } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { usePerformance } from '../hooks/usePerformance';

export default function ProfileCalibration() {
  const { isLowPower } = usePerformance();
  const [profile, setProfile] = useState({
    fullName: "Samitesh Panda",
    college: "VSSUT Burla",
    bio: "Passionate builder looking for high-impact hackathons. I specialize in scalable microservices.",
    github: "github.com/johndoe",
    leetcode: "",
  });

  const [skills, setSkills] = useState({
    Frontend: 6,
    Backend: 8,
    AIML: 3,
    "UI/UX": 5,
    "Cloud/DevOps": 7,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveComplete, setSaveComplete] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  
  const AVATARS = [
    "/samitesh_avatar.jpg",
    "https://api.dicebear.com/7.x/bottts/svg?seed=SP&backgroundColor=0b141a",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Matrix&backgroundColor=0b141a",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Forge&backgroundColor=0b141a",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Neural&backgroundColor=0b141a",
    "https://api.dicebear.com/7.x/bottts/svg?seed=Squad&backgroundColor=0b141a",
  ];
  const [avatar, setAvatar] = useState(AVATARS[0]);

  const handleSkillChange = (key, val) => {
    setSkills(prev => ({ ...prev, [key]: parseInt(val) }));
  };

  const handleSave = () => {
    setIsSaving(true);
    setSaveComplete(false);
    setTimeout(() => {
      setIsSaving(false);
      setSaveComplete(true);
      setTimeout(() => setSaveComplete(false), 2500);
    }, 1500); // Simulate API wait
  };

  const isGithubVerified = profile.github.trim().length > 0;

  const chartData = [
    { subject: 'Frontend', A: skills['Frontend'], fullMark: 10 },
    { subject: 'Backend', A: skills['Backend'], fullMark: 10 },
    { subject: 'AIML', A: skills['AIML'], fullMark: 10 },
    { subject: 'UI/UX', A: skills['UI/UX'], fullMark: 10 },
    { subject: 'Cloud/DevOps', A: skills['Cloud/DevOps'], fullMark: 10 },
  ];

  return (
    <motion.div
      initial={isLowPower ? { opacity: 0 } : { opacity: 0, y: 80 }}
      animate={{ opacity: 1, y: 0 }}
      exit={isLowPower ? { opacity: 0 } : { opacity: 0, y: 80 }}
      transition={isLowPower ? { duration: 0.3 } : { type: "spring", stiffness: 220, damping: 25, mass: 1.5 }}
      className="p-6 md:p-8 lg:p-10 w-full max-w-7xl mx-auto min-h-full flex flex-col relative z-10 pb-20"
    >
      <div className="mb-8 flex flex-col md:flex-row justify-between w-full items-start md:items-center gap-4">
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-[#e9edef] tracking-tight mb-2">Profile Matrix</h2>
          <p className="text-[#8696a0] font-medium max-w-xl text-base">Calibrate your neural vectors to perfectly adjust how the ML Engine parses your squad applications.</p>
        </div>
      </div>

      <div className={`bg-[#111b21]/90 ${isLowPower ? '' : 'backdrop-blur-3xl'} rounded-[2.5rem] border-[1.5px] border-[#202c33] shadow-[0_30px_60px_rgba(0,0,0,0.6)] p-8 md:p-12 w-full relative z-10 overflow-hidden`}>
        
        {/* Profile Header & Avatar */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12 relative z-10">
          {/* Avatar Upload Area */}
          <div 
            onClick={() => setShowAvatarModal(true)}
            className="relative group cursor-pointer w-36 h-36 rounded-full border-[3px] border-[#202c33] bg-[#2a3942] flex items-center justify-center overflow-hidden flex-shrink-0 transition-colors hover:border-[#00a884] shadow-xl"
          >
            <img src={avatar} alt="Profile Avatar" className="w-full h-full object-cover" />
            <div className={`absolute inset-0 bg-[#00a884]/90 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 ${isLowPower ? '' : 'backdrop-blur-sm'} z-10`}>
              <Camera size={40} className="text-white drop-shadow-lg" />
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left flex flex-col justify-center h-36 pt-2">
            <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
              <h3 className="text-4xl font-black text-[#e9edef] tracking-tight">{profile.fullName || "Your Name"}</h3>
              {isGithubVerified && (
                <div className="bg-[#00a884]/15 border border-[#00a884]/30 px-2.5 py-1 rounded-lg flex items-center gap-2 shadow-sm" title="GitHub Verified Profile">
                  <CheckCircle size={16} className="text-[#00a884]" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#00a884]">Verified Vector</span>
                </div>
              )}
            </div>
            <p className="text-[#8696a0] font-bold text-base md:text-lg tracking-wide">Level 4 Matrix Construct | {profile.college}</p>
          </div>
        </div>

        {/* Dynamic Dual Column Split */}
        <div className="flex flex-col xl:flex-row gap-16 relative z-10">
          
          {/* Left Column: Personal Base Data */}
          <div className="flex-1 flex flex-col gap-6">
            <h4 className="text-sm font-black text-[#00a884] mb-2 uppercase tracking-[0.2em] flex border-b border-[#202c33]/80 pb-4">Operator Baseline</h4>
            
            <div className="space-y-1.5 focus-within:text-[#00a884] transition-colors">
              <label className="text-[11px] font-black text-[#8696a0] uppercase tracking-widest pl-1 inherit-color transition-colors">Full Name</label>
              <input 
                type="text" 
                value={profile.fullName}
                onChange={e => setProfile({...profile, fullName: e.target.value})}
                className="w-full bg-[#0b141a]/60 text-[#e9edef] px-4 py-3.5 border-b-[3px] border-[#202c33] focus:border-[#00a884] hover:bg-[#0b141a]/80 focus:bg-[#0b141a] focus:outline-none transition-all font-bold text-lg rounded-t-xl"
              />
            </div>

            <div className="space-y-1.5 focus-within:text-[#00a884] transition-colors">
              <label className="text-[11px] font-black text-[#8696a0] uppercase tracking-widest pl-1 inherit-color transition-colors">Operational Base (College/University)</label>
              <input 
                type="text" 
                value={profile.college}
                onChange={e => setProfile({...profile, college: e.target.value})}
                className="w-full bg-[#0b141a]/60 text-[#e9edef] px-4 py-3.5 border-b-[3px] border-[#202c33] focus:border-[#00a884] hover:bg-[#0b141a]/80 focus:bg-[#0b141a] focus:outline-none transition-all font-bold text-lg rounded-t-xl"
              />
            </div>

            <div className="space-y-1.5 focus-within:text-[#00a884] transition-colors">
              <label className="text-[11px] font-black text-[#8696a0] uppercase tracking-widest pl-1 inherit-color transition-colors">Transmission (Bio)</label>
              <textarea 
                rows="4"
                value={profile.bio}
                onChange={e => setProfile({...profile, bio: e.target.value})}
                className="w-full bg-[#0b141a]/60 text-[#e9edef] px-4 py-4 border-b-[3px] border-[#202c33] focus:border-[#00a884] hover:bg-[#0b141a]/80 focus:bg-[#0b141a] focus:outline-none transition-all font-medium text-base rounded-t-xl resize-none leading-relaxed"
              />
            </div>

            <h4 className="text-sm font-black text-[#00a884] mb-2 uppercase tracking-[0.2em] border-b border-[#202c33]/80 pb-4 mt-6">Web & Code Integrations</h4>

            <div className="flex flex-col sm:flex-row gap-5 w-full">
              <div className="flex-1 space-y-2">
                <label className="text-[11px] font-black text-[#8696a0] uppercase tracking-widest pl-1 flex items-center gap-2"><Github size={14} className="text-[#e9edef]"/> GitHub Profile Array</label>
                <input 
                  type="text" 
                  value={profile.github}
                  onChange={e => setProfile({...profile, github: e.target.value})}
                  className="w-full bg-[#0b141a] text-[#8696a0] hover:text-[#e9edef] focus:text-[#e9edef] px-4 py-3.5 border-[2px] border-[#202c33] focus:border-[#00a884] focus:outline-none transition-all font-mono text-sm rounded-xl shadow-inner"
                  placeholder="github.com/..."
                />
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-[11px] font-black text-[#8696a0] uppercase tracking-widest pl-1 flex items-center gap-2"><Code size={14} className="text-[#e9edef]"/> LeetCode Handle</label>
                <input 
                  type="text" 
                  value={profile.leetcode}
                  onChange={e => setProfile({...profile, leetcode: e.target.value})}
                  className="w-full bg-[#0b141a] text-[#8696a0] hover:text-[#e9edef] focus:text-[#e9edef] px-4 py-3.5 border-[2px] border-[#202c33] focus:border-[#00a884] focus:outline-none transition-all font-mono text-sm rounded-xl shadow-inner"
                  placeholder="leetcode.com/..."
                />
              </div>
            </div>
          </div>

          {/* Right Column: Neural Skill Matrix */}
          <div className="flex-1 flex flex-col md:flex-row xl:flex-col items-center gap-12 bg-[#0b141a]/40 p-8 md:p-10 rounded-[2rem] border-[1.5px] border-[#202c33] shadow-inner relative overflow-hidden group">
            {/* Background Glow internally for aesthetics */}
            {!isLowPower && <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#00a884]/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-[#00a884]/10 transition-colors duration-1000"></div>}

            {/* Recharts Radar Visualization */}
            <div className="w-full h-64 md:w-80 md:h-80 flex-shrink-0 relative flex items-center justify-center drop-shadow-[0_0_20px_rgba(0,168,132,0.15)] z-10 -mt-2">
              <motion.div 
                className="absolute inset-0 pointer-events-none"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                    <PolarGrid stroke="#202c33" strokeDasharray="3 3"/>
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#8696a0', fontSize: 11, fontWeight: '900', textTransform: 'uppercase' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
                     <Radar
                      name="User"
                      dataKey="A"
                      stroke="#00a884"
                      strokeWidth={3}
                      fill="#00a884"
                      fillOpacity={0.25}
                      isAnimationActive={!isLowPower}
                      animationDuration={300}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </motion.div>
            </div>

            {/* The Sliders */}
            <div className={`w-full flex flex-col gap-6 relative z-10 bg-[#111b21]/80 ${isLowPower ? '' : 'backdrop-blur-md'} p-6 rounded-3xl border border-[#202c33]`}>
              <h4 className="text-sm font-black text-[#e9edef] uppercase tracking-widest mb-2 flex items-center border-b border-[#202c33] pb-4 w-full">
                Vector Outputs
              </h4>
              <div className="flex flex-col gap-6 w-full mt-2">
                {Object.keys(skills).map(skillName => (
                  <div key={skillName} className="flex flex-col gap-2.5 w-full">
                    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                      <span className="text-[#8696a0]">{skillName}</span>
                      <span className="text-[#00a884] font-black bg-[#00a884]/10 px-2.5 py-1 rounded border border-[#00a884]/30">{skills[skillName]}/10</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="10" 
                      value={skills[skillName]}
                      onChange={(e) => handleSkillChange(skillName, e.target.value)}
                      className="w-full h-2.5 rounded-full appearance-none cursor-pointer outline-none bg-[#202c33] accent-[#00a884] focus:accent-[#00b08a] transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Footer Action Buttons */}
        <div className="mt-16 flex flex-col-reverse sm:flex-row justify-end items-center gap-5 pt-8 border-t-[1.5px] border-[#202c33]/80 w-full relative z-10">
          <button className="w-full sm:w-auto px-10 py-4 rounded-full font-bold text-[#8696a0] hover:text-[#e9edef] border-2 border-[#202c33] hover:border-[#8696a0]/50 hover:bg-[#0b141a] transition-all flex items-center justify-center gap-2 active:scale-95 text-lg">
            <Eye size={20} />
            View Public Profile
          </button>
          
          <button 
            onClick={handleSave}
            disabled={isSaving || saveComplete}
            className={`w-full sm:w-auto px-12 py-4 rounded-full font-black text-white border-2 border-transparent transition-all flex items-center justify-center gap-3 active:scale-95 min-w-[260px] text-lg ${
              saveComplete 
              ? 'bg-[#0b141a] border-[#00a884] text-[#00a884] shadow-[0_0_20px_rgba(0,168,132,0.2)]'
              : isSaving 
                ? 'bg-[#00a884]/60 cursor-wait'
                : 'bg-[#00a884] hover:bg-[#00b08a] shadow-[0_4px_25px_rgba(0,168,132,0.4)] hover:shadow-[0_6px_30px_rgba(0,168,132,0.6)]'
            }`}
          >
            {isSaving ? (
              <React.Fragment><Loader2 size={20} className="animate-spin" /> Persisting Matrix...</React.Fragment>
            ) : saveComplete ? (
              <React.Fragment><CheckCircle size={20} /> Calibration Secured!</React.Fragment>
            ) : (
              <React.Fragment><Save size={20} /> Save Calibration</React.Fragment>
            )}
          </button>
        </div>

      </div>

      {/* Avatar Selection Modal */}
      <AnimatePresence>
        {showAvatarModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#0b141a]/80 ${isLowPower ? '' : 'backdrop-blur-sm'} px-4`}
            onClick={() => setShowAvatarModal(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="bg-[#111b21] border border-[#202c33] rounded-3xl p-8 max-w-lg w-full shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-[#e9edef] tracking-tight">Select Neural Avatar</h3>
                <button onClick={() => setShowAvatarModal(false)} className="text-[#8696a0] hover:text-white transition-colors">
                  <X size={24} />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                {AVATARS.map((av, i) => (
                  <div 
                    key={i}
                    onClick={() => { setAvatar(av); setShowAvatarModal(false); }}
                    className={`cursor-pointer rounded-2xl overflow-hidden border-[3px] transition-all aspect-square flex items-center justify-center bg-[#2a3942] relative group ${avatar === av ? 'border-[#00a884] shadow-[0_0_20px_rgba(0,168,132,0.4)]' : 'border-[#202c33] hover:border-[#8696a0]'}`}
                  >
                    <img src={av} alt={`Avatar option ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                    {avatar === av && (
                      <div className="absolute top-2 right-2 bg-[#00a884] rounded-full p-0.5">
                        <CheckCircle size={14} className="text-[#111b21]" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setShowAvatarModal(false)}
                className="mt-8 w-full py-3.5 rounded-xl border-2 border-[#202c33] text-[#8696a0] hover:text-[#e9edef] hover:border-[#8696a0]/50 hover:bg-[#202c33]/30 transition-colors font-bold tracking-wide active:scale-95"
              >
                Cancel Selection
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
