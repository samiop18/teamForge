import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Lock, Unlock, X, ShieldAlert, Cpu, ArrowLeft, Plus, UsersRound, UserPlus, Search, MessageCircle, Check, MapPin } from 'lucide-react';
import { usePerformance } from '../hooks/usePerformance';

export default function MySquadView({ onNavigate }) {
  const { isLowPower } = usePerformance();
  const [viewState, setViewState] = useState('list'); // 'list' | 'create' | 'manage'
  const [activeSquad, setActiveSquad] = useState(null);
  const [selectedProfileCard, setSelectedProfileCard] = useState(null);
  
  useEffect(() => {
    if (selectedProfileCard) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProfileCard]);

  // Mock Data
  const createdSquads = [
    { 
      id: 1, name: 'Alpha Strike', capacity: 4, filled: 2, role: 'Lead Architect', isPublic: false,
      members: [
        { id: 101, name: 'Samitesh Panda', role: 'Lead Architect', initials: 'SP', color: 'bg-[#00a884]', avatar: '/samitesh_avatar.jpg' },
        { id: 102, name: 'Sarah Chen', role: 'UX Designer', initials: 'SC', color: 'bg-purple-600', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' }
      ]
    }
  ];
  
  const joinedSquads = [
    { 
      id: 2, name: 'Neon Coders', capacity: 5, filled: 5, role: 'Frontend Dev', isPublic: true,
      members: [
        { id: 103, name: 'Mike Ross', role: 'Team Lead', initials: 'MR', color: 'bg-red-600', avatar: 'https://randomuser.me/api/portraits/men/46.jpg' },
        { id: 104, name: 'Emma Watson', role: 'Backend Dev', initials: 'EW', color: 'bg-green-600', avatar: 'https://randomuser.me/api/portraits/women/41.jpg' },
        { id: 105, name: 'You', role: 'Frontend Dev', initials: 'Y', color: 'bg-orange-600', avatar: '/samitesh_avatar.jpg' },
        { id: 106, name: 'Chris Evans', role: 'DevOps', initials: 'CE', color: 'bg-teal-600', avatar: 'https://randomuser.me/api/portraits/men/22.jpg' },
        { id: 107, name: 'Anna Lee', role: 'Designer', initials: 'AL', color: 'bg-indigo-600', avatar: 'https://randomuser.me/api/portraits/women/24.jpg' },
      ]
    },
    { 
      id: 3, name: 'Cyber Knights', capacity: 3, filled: 2, role: 'Backend Eng', isPublic: false,
      members: [
        { id: 108, name: 'David Kim', role: 'Data Scientist', initials: 'DK', color: 'bg-yellow-600' },
        { id: 109, name: 'You', role: 'Backend Eng', initials: 'Y', color: 'bg-orange-600' },
      ]
    },
  ];

  // Form State
  const [form, setForm] = useState({
    teamName: '',
    teamCapacity: 4,
    userRole: '',
    targetGender: 'Any',
    isPubliclyOpen: true,
    members: []
  });

  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');

  const [isRecruiting, setIsRecruiting] = useState(false);
  const [recruitQuery, setRecruitQuery] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [recommendedCandidates, setRecommendedCandidates] = useState([]);
  const [invitedCandidates, setInvitedCandidates] = useState([]);

  const handleScanRecruits = () => {
    if (!recruitQuery.trim()) return;
    setIsScanning(true);
    setRecommendedCandidates([]);
    
    // Simulate ML scan
    setTimeout(() => {
      setIsScanning(false);
      const baseProfiles = [
        { name: "Elena Rostova", in: "ER", c: "bg-indigo-600", s: 98, st: "Available now", col: "Veer Surendra Sai University of Technology", br: "Computer Science", yr: "Senior", gen: "Female", sk: ["React", "Node.js", "GraphQL"], av: "https://randomuser.me/api/portraits/women/44.jpg" },
        { name: "Marcus Thorne", in: "MT", c: "bg-rose-600", s: 85, st: "In multiple squads", col: "Veer Surendra Sai University of Technology", br: "Software Engineer", yr: "Junior", gen: "Male", sk: ["C++", "Rust", "AWS"], av: "https://randomuser.me/api/portraits/men/67.jpg" },
        { name: "David Chen", in: "DC", c: "bg-emerald-600", s: 94, st: "Looking for team", col: "Veer Surendra Sai University of Technology", br: "Data Science", yr: "Senior", gen: "Male", sk: ["Python", "PyTorch", "SQL"], av: "https://randomuser.me/api/portraits/men/29.jpg" },
        { name: "Sarah Jenkins", in: "SJ", c: "bg-amber-600", s: 91, st: "Available now", col: "Veer Surendra Sai University of Technology", br: "HCI", yr: "Sophomore", gen: "Female", sk: ["Figma", "UI/UX", "CSS"], av: "https://randomuser.me/api/portraits/women/65.jpg" },
        { name: "Liam O'Connor", in: "LO", c: "bg-violet-600", s: 88, st: "Evaluating offers", col: "Veer Surendra Sai University of Technology", br: "Physics", yr: "PhD", gen: "Male", sk: ["MATLAB", "Simulation", "Python"], av: "https://randomuser.me/api/portraits/men/82.jpg" },
        { name: "Aisha Patel", in: "AP", c: "bg-pink-600", s: 95, st: "Ready to join", col: "Veer Surendra Sai University of Technology", br: "Cybersecurity", yr: "Senior", gen: "Female", sk: ["Pen Testing", "Networking", "Linux"], av: "https://randomuser.me/api/portraits/women/89.jpg" },
        { name: "Jin Woo", in: "JW", c: "bg-cyan-600", s: 82, st: "Busy schedule", col: "Veer Surendra Sai University of Technology", br: "Computer Engineer", yr: "Grad", gen: "Male", sk: ["Embedded Systems", "C", "IoT"], av: "https://randomuser.me/api/portraits/men/51.jpg" },
        { name: "Carlos Mendez", in: "CM", c: "bg-orange-600", s: 89, st: "Available now", col: "Veer Surendra Sai University of Technology", br: "Information Tech", yr: "Junior", gen: "Male", sk: ["AWS", "Docker", "Kubernetes"], av: "https://randomuser.me/api/portraits/men/43.jpg" },
        { name: "Nina Kraviz", in: "NK", c: "bg-red-600", s: 97, st: "High priority match", col: "Veer Surendra Sai University of Technology", br: "Digital Media", yr: "Sophomore", gen: "Female", sk: ["3D Modeling", "Three.js", "Blender"], av: "https://randomuser.me/api/portraits/women/90.jpg" },
        { name: "Omar Farooq", in: "OF", c: "bg-teal-600", s: 90, st: "Looking for team", col: "Veer Surendra Sai University of Technology", br: "Computer Science", yr: "Freshman", gen: "Male", sk: ["Java", "Spring Boot", "MySQL"], av: "https://randomuser.me/api/portraits/men/57.jpg" },
        { name: "Jessica Day", in: "JD", c: "bg-blue-600", s: 86, st: "Available now", col: "Veer Surendra Sai University of Technology", br: "Cognitive Science", yr: "Senior", gen: "Female", sk: ["NLP", "HuggingFace", "Python"], av: "https://randomuser.me/api/portraits/women/55.jpg" },
        { name: "Wei Zhang", in: "WZ", c: "bg-fuchsia-600", s: 93, st: "Ready to join", col: "Veer Surendra Sai University of Technology", br: "Mathematics", yr: "Grad", gen: "Male", sk: ["Algorithms", "Cryptography", "C++"], av: "https://randomuser.me/api/portraits/men/84.jpg" },
        { name: "Tom Baker", in: "TB", c: "bg-lime-600", s: 79, st: "In multiple squads", col: "Veer Surendra Sai University of Technology", br: "Mechanical Engineer", yr: "Junior", gen: "Male", sk: ["CAD", "Robotics", "ROS"], av: "https://randomuser.me/api/portraits/men/14.jpg" },
        { name: "Emily Clark", in: "EC", c: "bg-yellow-600", s: 96, st: "Available now", col: "Veer Surendra Sai University of Technology", br: "Software Dev", yr: "Sophomore", gen: "Female", sk: ["Vue.js", "Firebase", "Tailwind"], av: "https://randomuser.me/api/portraits/women/61.jpg" },
        { name: "Zane Malik", in: "ZM", c: "bg-sky-600", s: 84, st: "Evaluating offers", col: "Veer Surendra Sai University of Technology", br: "Economics & CS", yr: "Senior", gen: "Male", sk: ["Solidity", "Web3", "Finance"], av: "https://randomuser.me/api/portraits/men/74.jpg" }
      ];
      setRecommendedCandidates(baseProfiles.map((p, i) => ({
        id: Date.now() + i, name: p.name, role: recruitQuery, initials: p.in, color: p.c, synergy: p.s, status: p.st,
        college: p.col, branch: p.br, year: p.yr, gender: p.gen, skills: p.sk, avatar: p.av
      })));
    }, 1500);
  };

  const handleInviteCandidate = (candidate) => {
    // Replaced auto-add logic to simulate sending a chat invite
    setInvitedCandidates(prev => [...prev, candidate.id]);
  };

  const handleRemoveMember = (id) => {
    setForm({ ...form, members: form.members.filter(m => m.id !== id) });
  };

  const handleAddSkill = (e) => {
    if (e.key === 'Enter' && skillInput.trim()) {
      e.preventDefault();
      if (!skills.includes(skillInput.trim().toUpperCase())) {
        setSkills([...skills, skillInput.trim().toUpperCase()]);
      }
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Squad Initialization Authorized:", { ...form, missingVectors: skills });
    
    // Simulate successful creation and go back to list
    setViewState('list');
  };

  const handleManage = (squad) => {
    setForm({
      teamName: squad.name,
      teamCapacity: squad.capacity,
      userRole: squad.role,
      targetUniversity: squad.targetUniversity || 'Veer Surendra Sai University of Technology',
      targetGender: 'Any',
      isPubliclyOpen: squad.isPublic,
      members: squad.members || []
    });
    setSkills(squad.skills || []);
    setActiveSquad(squad);
    setViewState('manage');
  };

  const openCreate = () => {
    setForm({
      teamName: '',
      teamCapacity: 4,
      userRole: '',
      targetUniversity: 'Veer Surendra Sai University of Technology',
      targetGender: 'Any',
      isPubliclyOpen: true,
      members: []
    });
    setSkills([]);
    setActiveSquad(null);
    setInvitedCandidates([]);
    setViewState('create');
  };

  const SquadCard = ({ squad, type }) => (
    <div className={`bg-[#111b21]/90 ${isLowPower ? '' : 'backdrop-blur-md'} rounded-3xl border-[1.5px] border-[#202c33] shadow-lg p-6 relative overflow-hidden group hover:border-[#00a884]/40 transition-colors`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="text-xl font-black text-[#e9edef] mb-1">{squad.name}</h4>
          <p className="text-sm text-[#00a884] font-bold tracking-wide uppercase">{squad.role}</p>
          <div className="flex items-center gap-1.5 text-[9px] text-[#8696a0] font-black mt-2 uppercase tracking-widest">
             <MapPin size={12} className="text-[#00a884]" /> {squad.targetUniversity || 'Veer Surendra Sai University of Technology'}
          </div>
        </div>
        <div className={`p-2 rounded-xl border ${squad.isPublic ? 'bg-[#00a884]/15 border-[#00a884]/30 text-[#00a884]' : 'bg-[#ffbc00]/15 border-[#ffbc00]/30 text-[#ffbc00]'}`}>
          {squad.isPublic ? <Unlock size={18} /> : <Lock size={18} />}
        </div>
      </div>
      <div className="flex items-center gap-4 mt-6">
        <div className="flex-1">
          <div className="flex justify-between mb-1">
             <span className="text-xs text-[#8696a0] font-bold uppercase tracking-wider">Capacity</span>
             <span className="text-xs text-[#e9edef] font-bold">{squad.filled} / {squad.capacity}</span>
          </div>
          <div className="w-full bg-[#202c33] h-2 rounded-full overflow-hidden">
            <div className="bg-[#00a884] h-full rounded-full transition-all duration-1000" style={{ width: `${(squad.filled / squad.capacity) * 100}%` }}></div>
          </div>
        </div>
        <button onClick={() => handleManage(squad)} className="h-10 px-4 bg-[#2a3942] hover:bg-[#00a884] hover:text-white text-[#e9edef] rounded-xl font-bold transition-all shadow-md active:scale-95 outline-none tracking-wide text-sm">
          {type === 'created' ? 'Manage' : 'View'}
        </button>
      </div>
    </div>
  );

  const renderList = () => (
    <>
      <div className="mb-10 w-full border-b border-[#202c33]/60 pb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-[#e9edef] tracking-tight mb-3 flex items-center gap-4">
            My Squads
          </h2>
          <p className="text-[#8696a0] font-bold max-w-2xl text-base leading-relaxed tracking-wide">
            Manage your established forces or review the squads you've deployed into.
          </p>
        </div>
        <button 
          onClick={openCreate}
          className="px-6 py-3.5 rounded-2xl font-black text-white text-sm bg-[#00a884] hover:bg-[#00b08a] shadow-[0_4px_20px_rgba(0,168,132,0.3)] hover:shadow-[0_6px_25px_rgba(0,168,132,0.5)] transition-all flex items-center gap-2 uppercase tracking-widest outline-none active:scale-95"
        >
          <Plus size={20} strokeWidth={2.5} /> Create Squad
        </button>
      </div>
  
      <div className="flex flex-col gap-12">
        <section>
          <h3 className="text-sm font-black text-[#e9edef] uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
            <ShieldAlert size={18} className="text-[#00a884]" /> Forged by You (Created)
          </h3>
          {createdSquads.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {createdSquads.map(squad => <SquadCard key={squad.id} squad={squad} type="created" />)}
            </div>
          ) : (
            <div className="bg-[#111b21]/60 border border-[#202c33] rounded-3xl p-10 text-center flex flex-col items-center justify-center">
               <div className="w-16 h-16 rounded-full bg-[#0b141a] flex items-center justify-center mb-4 border border-[#202c33]">
                  <Cpu className="text-[#8696a0]" size={28} />
               </div>
               <h4 className="text-xl font-bold text-[#e9edef] mb-2">No active formations</h4>
               <p className="text-[#8696a0] mb-6 max-w-md">You haven't established any squads yet. Forge a new team to begin seeking missing vectors.</p>
               <button onClick={openCreate} className="text-[#00a884] font-bold hover:underline underline-offset-4 tracking-wide">Initiate Forging Protocol</button>
            </div>
          )}
        </section>
  
        <section>
          <h3 className="text-sm font-black text-[#e9edef] uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
            <UsersRound size={18} className="text-[#00a884]" /> Joined Forces
          </h3>
          {joinedSquads.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {joinedSquads.map(squad => <SquadCard key={squad.id} squad={squad} type="joined" />)}
            </div>
          ) : (
            <div className="bg-[#111b21]/60 border border-[#202c33] rounded-3xl p-10 text-center text-[#8696a0]">
               You haven't joined any squads yet.
            </div>
          )}
        </section>
      </div>
    </>
  );

  const renderFormView = () => (
    <>
      <div className="mb-10 w-full border-b border-[#202c33]/60 pb-8 flex flex-col gap-4">
        <button 
          onClick={() => setViewState('list')}
          className="flex items-center gap-2 text-[#8696a0] hover:text-[#e9edef] font-bold tracking-wide transition-colors outline-none mb-2 w-fit"
        >
          <ArrowLeft size={18} /> Back to My Squads
        </button>
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-[#e9edef] tracking-tight mb-3 flex items-center gap-4">
            {viewState === 'create' ? "Forging Chamber" : "Squad Management"}
          </h2>
          <p className="text-[#8696a0] font-bold max-w-2xl text-base leading-relaxed tracking-wide">
            {viewState === 'create' ? "Establish the core parameters of your squad. The ML engine will automatically seek out profiles fulfilling your exact specified missing vectors." : "Review and update the core parameters of this squad or observe its current matrices."}
          </p>
        </div>
      </div>

      <div className={`bg-[#111b21]/90 ${isLowPower ? '' : 'backdrop-blur-3xl'} rounded-[2.5rem] border-[1.5px] border-[#202c33] shadow-[0_30px_80px_rgba(0,0,0,0.7)] p-8 md:p-12 w-full relative z-10 overflow-hidden`}>
        {/* Subtle background glow */}
        {!isLowPower && <div className="absolute top-0 right-0 w-80 h-80 bg-[#00a884]/5 rounded-full blur-[100px] pointer-events-none"></div>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-12 relative z-10">

          {/* Section 1: Core Identities */}
          <div className="flex flex-col gap-6">
            <h3 className="text-sm font-black text-[#00a884] uppercase tracking-[0.25em] border-b border-[#202c33]/60 pb-3 flex items-center gap-3">
              <Cpu size={18} strokeWidth={2.5} /> Core Identifiers
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-2 focus-within:text-[#00a884] transition-colors">
                <label className="text-[11px] font-black text-[#8696a0] uppercase tracking-widest pl-1 inherit-color transition-colors">Team Name</label>
                <input
                  required
                  type="text"
                  value={form.teamName}
                  onChange={e => setForm({ ...form, teamName: e.target.value })}
                  className="w-full bg-[#0b141a]/60 text-[#e9edef] px-5 py-4 border-b-[3px] border-[#202c33] focus:border-[#00a884] hover:bg-[#0b141a]/80 focus:bg-[#0b141a] focus:outline-none transition-all font-bold text-xl rounded-t-2xl shadow-inner"
                  placeholder="Enter Team Name"
                />
              </div>

              <div className="space-y-2 focus-within:text-[#00a884] transition-colors">
                <label className="text-[11px] font-black text-[#8696a0] uppercase tracking-widest pl-1 inherit-color transition-colors">Team Size</label>
                <div className="flex items-center gap-6 bg-[#0b141a]/60 px-5 py-[13px] border-b-[3px] border-[#202c33] hover:bg-[#0b141a]/80 focus-within:bg-[#0b141a] focus-within:border-[#00a884] transition-all rounded-t-2xl shadow-inner">
                  <input
                    type="range"
                    min="2"
                    max="6"
                    value={form.teamCapacity}
                    onChange={e => setForm({ ...form, teamCapacity: parseInt(e.target.value) })}
                    className="flex-1 h-3 rounded-full appearance-none cursor-pointer outline-none bg-[#202c33] accent-[#00a884] focus:accent-[#00b08a] transition-all"
                  />
                  <div className="w-14 h-12 flex items-center justify-center bg-[#111b21] border-2 border-[#202c33] rounded-xl text-[#00a884] font-black text-2xl shadow-md">
                    {form.teamCapacity}
                  </div>
                </div>
              </div>

              <div className="space-y-2 focus-within:text-[#00a884] transition-colors col-span-1 lg:col-span-2">
                <label className="text-[11px] font-black text-[#8696a0] uppercase tracking-widest pl-1 inherit-color transition-colors">Neural Campus Node (Target Network)</label>
                <div className="flex items-center gap-3 bg-[#0b141a]/60 px-5 py-4 border-b-[3px] border-[#202c33] focus-within:border-[#00a884] hover:bg-[#0b141a]/80 focus-within:bg-[#0b141a] transition-all rounded-t-2xl shadow-inner">
                  <MapPin size={20} className="text-[#00a884] opacity-80" />
                  <input
                    required
                    type="text"
                    value={form.targetUniversity}
                    onChange={e => setForm({ ...form, targetUniversity: e.target.value })}
                    className="w-full bg-transparent text-[#e9edef] outline-none font-bold text-lg focus:placeholder-transparent placeholder-[#202c33]/80"
                    placeholder="E.g., Veer Surendra Sai University of Technology"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Recruitment Constraints */}
          <div className="flex flex-col gap-6">
            <h3 className="text-sm font-black text-[#00a884] uppercase tracking-[0.25em] border-b border-[#202c33]/60 pb-3 flex items-center gap-3 focus-within:text-[#00a884] transition-colors">
              <Users size={18} strokeWidth={2.5} /> Recruitment Matrices
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="space-y-2 focus-within:text-[#00a884] transition-colors">
                <label className="text-[11px] font-black text-[#8696a0] uppercase tracking-widest pl-1 inherit-color transition-colors">Your Role</label>
                <input
                  required
                  type="text"
                  value={form.userRole}
                  onChange={e => setForm({ ...form, userRole: e.target.value })}
                  className="w-full bg-[#0b141a]/60 text-[#e9edef] px-5 py-4 border-b-[3px] border-[#202c33] focus:border-[#00a884] hover:bg-[#0b141a]/80 focus:bg-[#0b141a] focus:outline-none transition-all font-bold text-xl rounded-t-2xl shadow-inner"
                  placeholder="e.g. Lead Architect"
                />
              </div>

              <div className="space-y-2 focus-within:text-[#00a884] transition-colors relative">
                <label className="text-[11px] font-black text-[#8696a0] uppercase tracking-widest pl-1 inherit-color transition-colors flex items-center gap-2">
                  Target Gender Preference
                  <span className="px-2 py-0.5 rounded border border-[#00a884]/30 bg-[#00a884]/15 text-[9px] font-black tracking-widest uppercase text-[#00a884]">System Priority</span>
                </label>
                <div className="relative">
                  <select
                    value={form.targetGender}
                    onChange={e => setForm({ ...form, targetGender: e.target.value })}
                    className="w-full bg-[#0b141a]/60 text-[#e9edef] px-5 py-4 border-b-[3px] border-[#202c33] focus:border-[#00a884] hover:bg-[#0b141a]/80 focus:bg-[#0b141a] focus:outline-none transition-all font-bold text-lg rounded-t-2xl appearance-none cursor-pointer shadow-inner"
                  >
                    <option value="Any" className="font-bold bg-[#0b141a] text-[#8696a0]">Any (Maximum Reach)</option>
                    <option value="All Female" className="font-bold bg-[#0b141a] text-[#e9edef] py-2">Strictly Female-Led Squad</option>
                    <option value="All Male" className="font-bold bg-[#0b141a] text-[#e9edef] py-2">Strictly Male-Led Squad</option>
                    <option value="Mixed Diversity" className="font-bold bg-[#0b141a] text-[#e9edef]">Strict Mixed Diversity Requirement</option>
                    <option value="Atleast one female" className="font-bold bg-[#0b141a] text-[#e9edef]">Atleast 1 female</option>
                    <option value="Atleast two females" className="font-bold bg-[#0b141a] text-[#e9edef]">Atleast 2 females</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-6 text-[#8696a0]">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M5.516 7.548c0.436-0.446 1.043-0.481 1.576 0l2.908 2.853 2.908-2.853c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615l-3.695 3.65c-0.433 0.436-1.141 0.436-1.574 0l-3.697-3.65c-0.408-0.418-0.436-1.17 0-1.615z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2 focus-within:text-[#00a884] transition-colors pt-4">
              <label className="text-[11px] font-black text-[#8696a0] uppercase tracking-widest pl-1 inherit-color transition-colors">Missing Neural Vectors (Required Tooling)</label>
              <div className="w-full bg-[#0b141a]/60 border-b-[3px] border-[#202c33] hover:bg-[#0b141a]/80 focus-within:bg-[#0b141a] focus-within:border-[#00a884] transition-all rounded-t-2xl p-4 min-h-[80px] flex flex-wrap items-center gap-3 shadow-inner">
                <AnimatePresence>
                  {skills.map((skill, index) => (
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      key={index}
                      className="bg-[#2a3942] border-[1.5px] border-[#00a884]/60 text-[#e9edef] text-sm font-black px-4 py-2 rounded-xl flex items-center gap-3 shadow-[0_0_15px_rgba(0,168,132,0.15)]"
                    >
                      {skill}
                      <button type="button" onClick={() => removeSkill(skill)} className="text-[#8696a0] hover:text-[#ffbc00] outline-none transition-colors border-l border-[#8696a0]/30 pl-3">
                        <X size={16} strokeWidth={3} />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <input
                  type="text"
                  value={skillInput}
                  onChange={e => setSkillInput(e.target.value)}
                  onKeyDown={handleAddSkill}
                  placeholder={skills.length === 0 ? "Type a skill & press Enter..." : "Add another vector..."}
                  className="flex-1 min-w-[250px] bg-transparent text-[#e9edef] px-3 py-2 outline-none font-bold text-lg h-full placeholder-[#202c33]"
                />
              </div>
              <p className="text-[11px] text-[#8696a0] pl-1 font-bold mt-2 tracking-widest uppercase opacity-80">
                The ML Algorithm explicitly prioritizes applicants possessing these specialized vectors.
              </p>
            </div>
          </div>

          {/* Section 3: Members Roster (Unified for both Create and Manage) */}
          <div className="flex flex-col gap-6">
            <h3 className="text-sm font-black text-[#00a884] uppercase tracking-[0.25em] border-b border-[#202c33]/60 pb-3 flex items-center justify-between">
              <span className="flex items-center gap-3"><UsersRound size={18} strokeWidth={2.5} /> Active Roster ({form.members.length}/{form.teamCapacity})</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence>
                {form.members.map(member => (
                  <motion.div 
                    key={member.id} 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-[#0b141a]/60 border border-[#202c33] rounded-2xl p-4 flex items-center justify-between gap-4 hover:border-[#00a884]/40 transition-colors shadow-sm group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg shadow-inner overflow-hidden ${member.color || 'bg-[#2a3942]'}`}>
                         {member.avatar ? <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" /> : member.initials}
                      </div>
                      <div>
                         <p className="text-base font-bold text-[#e9edef] mb-0.5">{member.name}</p>
                         <p className="text-[10px] text-[#00a884] font-black tracking-widest uppercase">{member.role}</p>
                      </div>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => handleRemoveMember(member.id)}
                      className="p-2 text-[#8696a0] hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-colors opacity-0 group-hover:opacity-100 outline-none"
                      title="Remove Member"
                    >
                      <X size={20} strokeWidth={2.5} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {/* Empty slots placeholders / Add interface */}
              {Array.from({ length: Math.max(0, form.teamCapacity - form.members.length) }).map((_, idx) => {
                if (idx === 0) {
                  // Render the Recommendation / Search form for the first empty slot
                  return (
                    <div key="add-interface" className="col-span-1 md:col-span-2 flex flex-col gap-4">
                      {!isRecruiting ? (
                        <motion.div 
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                          onClick={() => setIsRecruiting(true)} 
                          className="bg-[#0b141a]/30 border border-dashed border-[#202c33] hover:border-[#00a884]/60 rounded-2xl p-4 flex items-center justify-center gap-3 cursor-pointer group transition-colors shadow-sm"
                        >
                           <Plus size={24} className="text-[#8696a0] group-hover:text-[#00a884] transition-colors" />
                           <span className="font-bold text-[#8696a0] group-hover:text-[#e9edef] transition-colors">Recruit New Member</span>
                        </motion.div>
                      ) : (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                          className="bg-[#111b21] border-[1.5px] border-[#00a884]/40 rounded-2xl p-6 shadow-lg flex flex-col gap-6"
                        >
                          <div className="flex justify-between items-center border-b border-[#202c33] pb-3">
                             <h4 className="text-[#00a884] font-black uppercase tracking-widest text-xs flex items-center gap-2">
                               <Search size={16} /> Neural Candidate Scanner
                             </h4>
                             <button type="button" onClick={() => setIsRecruiting(false)} className="text-[#8696a0] hover:text-white outline-none"><X size={18} /></button>
                          </div>
                          
                          <div className="flex gap-3">
                             <input 
                               type="text" 
                               value={recruitQuery}
                               onChange={(e) => setRecruitQuery(e.target.value)}
                               onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleScanRecruits())}
                               placeholder="Enter desired role (e.g. Backend Dev)"
                               className="flex-1 bg-[#0b141a]/60 text-[#e9edef] border border-[#202c33] focus:border-[#00a884] outline-none rounded-xl px-4 py-3 font-bold"
                             />
                             <button 
                               type="button"
                               onClick={handleScanRecruits}
                               disabled={!recruitQuery.trim() || isScanning}
                               className="px-6 bg-[#00a884] hover:bg-[#00b08a] disabled:bg-[#202c33] disabled:text-[#8696a0] text-white rounded-xl font-bold transition-colors uppercase tracking-widest text-sm outline-none"
                             >
                               {isScanning ? 'Scanning...' : 'Scan'}
                             </button>
                          </div>

                          {/* Loading State */}
                          {isScanning && (
                             <div className="flex flex-col items-center py-10">
                                <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
                                  {!isLowPower && <motion.div animate={{ scale: [1, 1.5, 2], opacity: [1, 0.5, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }} className="absolute inset-0 rounded-full border-2 border-[#00a884]" />}
                                  {!isLowPower && <motion.div animate={{ scale: [1, 1.2, 1.5], opacity: [1, 0.5, 0] }} transition={{ delay: 0.5, repeat: Infinity, duration: 2, ease: "easeOut" }} className="absolute inset-0 rounded-full border-2 border-[#00a884]" />}
                                  <Cpu size={28} className={`text-[#00a884] relative z-10 ${isLowPower ? 'animate-pulse' : 'animate-bounce'}`} />
                                </div>
                                <p className="text-[#8696a0] font-black text-sm tracking-[0.2em] uppercase">Deep Scanning Ecosystem...</p>
                             </div>
                          )}

                          {/* Results Grid */}
                          {!isScanning && recommendedCandidates.length > 0 && (
                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                               {recommendedCandidates.map(candidate => (
                                  <div 
                                    key={candidate.id} 
                                    onClick={() => setSelectedProfileCard(candidate)}
                                    className="bg-[#0b141a] border border-[#202c33] rounded-xl p-4 hover:border-[#00a884]/30 cursor-pointer transition-all flex flex-col gap-4 group"
                                  >
                                     <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm shadow-inner overflow-hidden ${candidate.color}`}>
                                           {candidate.avatar ? <img src={candidate.avatar} alt={candidate.name} className="w-full h-full object-cover" /> : candidate.initials}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                           <h5 className="font-bold text-[#e9edef] group-hover:text-[#00a884] truncate transition-colors">{candidate.name}</h5>
                                           <p className="text-[10px] text-[#8696a0] uppercase tracking-widest truncate">{candidate.status}</p>
                                        </div>
                                        <div className="flex flex-col items-end">
                                           <span className="text-[#00a884] font-black text-sm">{candidate.synergy}%</span>
                                           <span className="text-[8px] text-[#8696a0] uppercase tracking-widest">Synergy</span>
                                        </div>
                                     </div>
                                     
                                     <div className="flex gap-2 mt-2">
                                        {invitedCandidates.includes(candidate.id) ? (
                                           <button type="button" onClick={(e) => e.stopPropagation()} disabled className="flex-1 bg-[#202c33] text-[#00a884] py-2 rounded-lg font-bold text-xs uppercase tracking-widest outline-none shadow-inner flex items-center justify-center gap-2 relative z-10">
                                              <Check size={14} /> Invite Sent
                                           </button>
                                        ) : (
                                           <button type="button" onClick={(e) => { e.stopPropagation(); handleInviteCandidate(candidate); }} className="flex-1 bg-[#00a884]/10 hover:bg-[#00a884] text-[#00a884] hover:text-white border border-[#00a884]/30 transition-colors py-2 rounded-lg font-bold text-xs uppercase tracking-widest outline-none relative z-10">
                                             Invite to Squad
                                           </button>
                                        )}
                                        <button type="button" onClick={(e) => { e.stopPropagation(); onNavigate('messages', { id: `dm-${candidate.id}`, name: candidate.name, avatar: candidate.initials, type: 'dm' }); }} className="px-4 py-2 bg-[#202c33] hover:bg-[#2a3942] text-[#e9edef] rounded-lg transition-colors outline-none cursor-pointer relative z-10" title="Message">
                                          <MessageCircle size={16} />
                                        </button>
                                     </div>
                                  </div>
                               ))}
                             </div>
                          )}
                        </motion.div>
                      )}
                    </div>
                  );
                }
                
                return (
                  <div key={`empty-${idx}`} className="bg-[#0b141a]/30 border border-dashed border-[#202c33] rounded-2xl p-4 flex items-center gap-4 opacity-50">
                    <div className="w-12 h-12 rounded-full bg-[#111b21] flex items-center justify-center border border-[#202c33]">
                       <UserPlus size={20} className="text-[#8696a0]" />
                    </div>
                    <div>
                       <p className="text-sm font-bold text-[#8696a0]">Empty Slot</p>
                       <p className="text-[10px] text-[#8696a0] opacity-60 font-black tracking-widest uppercase">Awaiting Recruit</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 4: Privacy settings */}
          <div className="flex flex-col sm:flex-row items-center justify-between bg-[#0b141a]/50 p-8 rounded-3xl border-2 border-[#202c33] gap-6 hover:border-[#00a884]/40 transition-all mt-6 shadow-md">
            <div className="flex items-center gap-6 w-full">
              <div className={`p-5 rounded-2xl border-2 transition-all duration-500 shadow-inner ${form.isPubliclyOpen ? 'bg-[#00a884]/15 border-[#00a884]/50 text-[#00a884]' : 'bg-[#ffbc00]/15 border-[#ffbc00]/50 text-[#ffbc00]'}`}>
                {form.isPubliclyOpen ? <Unlock size={32} strokeWidth={2.5} /> : <Lock size={32} strokeWidth={2.5} />}
              </div>
              <div className="flex flex-col flex-1">
                <h4 className="text-xl font-black text-[#e9edef] tracking-tight mb-1">
                  {form.isPubliclyOpen ? "Open to Ecosystem" : "Private & Locked"}
                </h4>
                <p className="text-[14px] text-[#8696a0] font-bold leading-relaxed max-w-md">
                  {form.isPubliclyOpen ? "Anyone whose neural matrix matches your vectors can locate this squad." : "Squad requires a direct encryption invitation URL to join or view."}
                </p>
              </div>

              {/* Toggle switch */}
              <div
                onClick={() => setForm({ ...form, isPubliclyOpen: !form.isPubliclyOpen })}
                className={`w-20 h-10 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-500 shadow-inner flex-shrink-0 ${form.isPubliclyOpen ? 'bg-[#00a884] border border-[#00b08a] justify-end' : 'bg-[#2a3942] border border-[#202c33] justify-start'}`}
              >
                <motion.div
                  className="bg-white w-8 h-8 rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </div>
            </div>
          </div>

          {/* Submit Action */}
          <div className="mt-8 border-t-2 border-[#202c33]/80 pt-10 flex w-full relative z-10">
            <button
              type="submit"
              className="w-full py-5 rounded-[1.5rem] font-black text-white text-xl bg-[#00a884] border-2 border-transparent hover:bg-[#00b08a] shadow-[0_8px_40px_rgba(0,168,132,0.4)] hover:shadow-[0_12px_50px_rgba(0,168,132,0.6)] transition-all active:scale-[0.98] flex items-center justify-center gap-4 uppercase tracking-[0.2em] group outline-none"
            >
              <ShieldAlert size={28} className="group-hover:scale-110 transition-transform" />
              {viewState === 'create' ? "Initialize Squad Forging" : "Update Squad Parameters"}
            </button>
          </div>

        </form>
      </div>
    </>
  );

  return (
    <>
      <AnimatePresence mode="wait">
        {viewState === 'list' ? (
          <motion.div
            key="list-view"
            initial={isLowPower ? { opacity: 0 } : { opacity: 0, scale: 0.98, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={isLowPower ? { opacity: 0 } : { opacity: 0, scale: 0.98, x: -20 }}
            transition={{ duration: isLowPower ? 0.3 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 md:p-8 lg:p-10 w-full max-w-6xl mx-auto min-h-full flex flex-col relative z-10 pb-20"
          >
            {renderList()}
          </motion.div>
        ) : (
          <motion.div
            key={viewState === 'manage' ? 'manage-view' : 'create-view'}
            initial={isLowPower ? { opacity: 0 } : { opacity: 0, scale: 0.98, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={isLowPower ? { opacity: 0 } : { opacity: 0, scale: 0.98, x: 20 }}
            transition={{ duration: isLowPower ? 0.3 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="p-6 md:p-8 lg:p-10 w-full max-w-6xl mx-auto min-h-full flex flex-col relative z-10 pb-20"
          >
            {renderFormView()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Card Modal */}
      {typeof document !== 'undefined' && createPortal(
        <AnimatePresence>
          {selectedProfileCard && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSelectedProfileCard(null)}
              className={`absolute inset-0 bg-[#0b141a]/80 ${isLowPower ? '' : 'backdrop-blur-sm'} cursor-pointer`}
            />
            <motion.div 
              initial={isLowPower ? { opacity: 0, y: 10 } : { opacity: 0, scale: 0.95, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={isLowPower ? { opacity: 0, y: 10 } : { opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-[#111b21] border border-[#202c33] rounded-3xl shadow-[0_30px_60px_rgba(0,0,0,0.6)] overflow-hidden z-20"
            >
              <div className={`h-24 w-full ${selectedProfileCard.color} ${isLowPower ? 'opacity-50' : 'opacity-80'} border-b border-[#202c33] relative`}>
                <div className="absolute inset-0 bg-gradient-to-t from-[#111b21] to-transparent"></div>
              </div>
              
              <button 
                onClick={() => setSelectedProfileCard(null)}
                className="absolute top-4 right-4 p-2 bg-[#0b141a]/60 hover:bg-[#202c33] text-[#e9edef] rounded-full transition-colors z-30 outline-none"
              >
                <X size={18} />
              </button>

              <div className="px-6 pb-6 relative">
                <div className="flex justify-between items-end -mt-12 mb-4">
                  <div className={`w-24 h-24 rounded-[1.25rem] flex items-center justify-center text-white font-black text-3xl shadow-xl border-[5px] border-[#111b21] overflow-hidden ${selectedProfileCard.color} relative z-30`}>
                     {selectedProfileCard.avatar ? <img src={selectedProfileCard.avatar} alt={selectedProfileCard.name} className="w-full h-full object-cover" /> : selectedProfileCard.initials}
                  </div>
                  <div className="bg-[#00a884]/10 border border-[#00a884]/30 px-3 py-1.5 rounded-xl flex items-center gap-2 mb-2 relative z-30">
                     <span className="text-[#00a884] font-black">{selectedProfileCard.synergy}%</span>
                     <span className="text-[10px] text-[#00a884] uppercase tracking-widest font-bold">Synergy</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-2xl font-black text-[#e9edef] tracking-tight">{selectedProfileCard.name}</h3>
                  <p className="text-[#00a884] font-bold text-sm mb-1">{selectedProfileCard.role}</p>
                  <p className="text-[#8696a0] text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 mt-2">
                    <span className="w-2 h-2 rounded-full bg-[#00a884]"></span> {selectedProfileCard.status}
                  </p>
                </div>

                <div className="bg-[#0b141a] rounded-2xl border border-[#202c33] p-4 mb-5 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] text-[#8696a0] uppercase tracking-widest font-black mb-1">College</p>
                    <p className="text-sm font-bold text-[#e9edef]">{selectedProfileCard.college}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#8696a0] uppercase tracking-widest font-black mb-1">Branch</p>
                    <p className="text-sm font-bold text-[#e9edef]">{selectedProfileCard.branch}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#8696a0] uppercase tracking-widest font-black mb-1">Graduation Year</p>
                    <p className="text-sm font-bold text-[#e9edef]">{selectedProfileCard.year}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#8696a0] uppercase tracking-widest font-black mb-1">Identity</p>
                    <p className="text-sm font-bold text-[#e9edef]">{selectedProfileCard.gender}</p>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] text-[#8696a0] uppercase tracking-widest font-black mb-3">Extracted Technical Vectors</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProfileCard.skills?.map((skill, idx) => (
                      <span key={idx} className="px-3 py-1.5 bg-[#202c33] text-[#e9edef] text-xs font-bold rounded-lg border border-[#2a3942]">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
    )}
    </>
  );
}
