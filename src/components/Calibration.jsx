import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, CheckCircle2, Brain } from 'lucide-react';

const SKILLS = [
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'uiux', label: 'UI/UX' },
  { id: 'aiml', label: 'AI/ML' },
  { id: 'devops', label: 'DevOps' }
];

export default function Calibration({ onProceed }) {
  const [skills, setSkills] = useState({
    frontend: 5,
    backend: 5,
    uiux: 5,
    aiml: 5,
    devops: 5
  });

  const [github, setGithub] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  const handleSliderChange = (id, value) => {
    setSkills(prev => ({ ...prev, [id]: parseInt(value) }));
  };

  const handleVerify = () => {
    if (github.trim()) {
      setIsVerified(true);
    }
  };

  // Custom SVG Radar Chart Calculation
  const size = 240;
  const center = size / 2;
  const maxRadius = center - 20; // 20px padding for labels
  const totalPoints = SKILLS.length;

  const getCoordinates = (value, index) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / totalPoints;
    const radius = (value / 10) * maxRadius;
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle)
    };
  };

  // Generate radar polygon points string based on live skills
  const pointsString = SKILLS.map((skill, index) => {
    const { x, y } = getCoordinates(skills[skill.id], index);
    return `${x},${y}`;
  }).join(' ');

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center"
    >
      <div className="bg-[#111b21] border border-[#202c33] rounded-2xl p-6 md:p-10 shadow-2xl w-full">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[#00a884] mb-3 font-sans tracking-tight">
            Calibrate Your Tech Stack
          </h2>
          <p className="text-[#8696a0] text-lg">
            Our ML engine uses these vectors to find your optimal squad.
          </p>
        </div>

        {/* Dual Column Layout */}
        <div className="flex flex-col md:flex-row gap-12 items-center justify-between mb-8">
          
          {/* Left Column: Input Sliders */}
          <div className="flex-1 w-full flex flex-col gap-6">
            {SKILLS.map((skill) => (
              <div key={skill.id} className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label className="text-white font-medium tracking-wide">{skill.label}</label>
                  <span className="text-[#00a884] font-bold w-6 text-right">{skills[skill.id]}</span>
                </div>
                {/* Custom Tailwind styled range input */}
                <input 
                  type="range" 
                  min="0" 
                  max="10" 
                  value={skills[skill.id]}
                  onChange={(e) => handleSliderChange(skill.id, e.target.value)}
                  className="w-full h-2 rounded-lg appearance-none cursor-pointer outline-none bg-[#202c33] accent-[#00a884]"
                  style={{
                    boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5)'
                  }}
                />
              </div>
            ))}

            {/* GitHub Verification */}
            <div className="mt-4 p-4 border border-[#202c33] rounded-xl bg-opacity-50 bg-[#0b141a]">
              <label className="block text-sm text-[#8696a0] mb-2 font-medium">Link GitHub Profile</label>
              <div className="flex gap-3">
                <div className="relative flex-1">
                  <Github size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#8696a0]" />
                  <input 
                    type="text" 
                    placeholder="Username" 
                    value={github}
                    onChange={(e) => { setGithub(e.target.value); setIsVerified(false); }}
                    className="w-full pl-10 pr-4 py-2 bg-[#111b21] border border-[#202c33] rounded-lg text-white focus:outline-none focus:border-[#00a884] transition-colors"
                  />
                </div>
                <button 
                  onClick={handleVerify}
                  className={`px-4 py-2 rounded-lg font-medium transition-all active:scale-95 flex items-center justify-center min-w-[100px] ${
                    isVerified 
                      ? 'bg-[#202c33] text-[#00a884] cursor-default' 
                      : 'bg-[#202c33] text-white hover:text-[#00a884] hover:shadow-[0_0_12px_rgba(0,168,132,0.4)] hover:border-[#00a884] border border-transparent cursor-pointer'
                  }`}
                >
                  {isVerified ? <CheckCircle2 size={20} /> : 'Verify'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: SVG Radar Chart */}
          <div className="flex-1 w-full flex justify-center items-center">
            <div className="relative" style={{ width: size, height: size }}>
              <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                {/* Draw Grid Polygons */}
                {[2, 4, 6, 8, 10].map((level) => {
                  const gridPoints = SKILLS.map((_, i) => {
                    const { x, y } = getCoordinates(level, i);
                    return `${x},${y}`;
                  }).join(' ');
                  return (
                    <polygon 
                      key={`grid-${level}`}
                      points={gridPoints}
                      fill="none"
                      stroke="#8696a0"
                      strokeWidth="1"
                      strokeOpacity="0.3"
                    />
                  );
                })}

                {/* Draw Axes passing through center */}
                {SKILLS.map((_, index) => {
                  const { x, y } = getCoordinates(10, index);
                  return (
                    <line 
                      key={`axis-${index}`}
                      x1={center} 
                      y1={center} 
                      x2={x} 
                      y2={y} 
                      stroke="#8696a0" 
                      strokeWidth="1" 
                      strokeOpacity="0.3" 
                    />
                  );
                })}

                {/* Draw Live Capability Polygon */}
                <motion.polygon 
                  points={pointsString}
                  fill="rgba(0, 168, 132, 0.2)"
                  stroke="#00a884"
                  strokeWidth="2"
                  className="drop-shadow-[0_0_8px_rgba(0,168,132,0.5)]"
                  initial={false}
                  animate={{ points: pointsString }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                />

                {/* Draw Dots on polygon vertices */}
                {SKILLS.map((skill, index) => {
                  const { x, y } = getCoordinates(skills[skill.id], index);
                  return (
                    <motion.circle 
                      key={`dot-${skill.id}`}
                      cx={x}
                      cy={y}
                      r="4"
                      fill="#00a884"
                      initial={false}
                      animate={{ cx: x, cy: y }}
                      transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    />
                  );
                })}
              </svg>

              {/* Labels */}
              {SKILLS.map((skill, index) => {
                // Determine label position based on angle
                const angle = -Math.PI / 2 + (index * 2 * Math.PI) / totalPoints;
                const labelRadius = maxRadius + 15;
                const x = center + labelRadius * Math.cos(angle);
                const y = center + labelRadius * Math.sin(angle);
                
                // Align text somewhat intelligently
                let anchor = "middle";
                if (Math.cos(angle) > 0.1) anchor = "start";
                if (Math.cos(angle) < -0.1) anchor = "end";

                return (
                  <div 
                    key={`label-${skill.id}`}
                    className="absolute text-xs font-semibold text-[#8696a0] pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
                    style={{ 
                      left: `${x}px`, 
                      top: `${y}px`,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {skill.label}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="flex justify-center mt-6">
          <button 
            onClick={onProceed}
            className="group relative px-10 py-3 rounded-full bg-transparent overflow-hidden active:scale-95 transition-transform"
          >
            <div className="absolute inset-0 bg-[#00a884] group-hover:animate-pulse opacity-90 group-hover:opacity-100 transition-opacity"></div>
            <span className="relative z-10 text-white font-semibold text-lg drop-shadow-md flex items-center gap-2">
              Proceed to Forge
              <Brain size={20} />
            </span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
