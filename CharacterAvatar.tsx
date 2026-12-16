import React from 'react';
import { Laptop, Sparkles, Code2, Terminal } from 'lucide-react';

interface CharacterAvatarProps {
  currentSection: string;
  isHovered?: boolean;
}

export const CharacterAvatar: React.FC<CharacterAvatarProps> = ({ currentSection, isHovered }) => {
  const getActionPose = () => {
    switch (currentSection) {
      case 'about':
        return { text: "Architecting UI & AI", icon: <Terminal className="w-4 h-4 text-cyan-400" /> };
      case 'skills':
        return { text: "Constellation of Skills", icon: <Sparkles className="w-4 h-4 text-amber-400" /> };
      case 'projects':
        return { text: "Deploying ToolVerse AI", icon: <Laptop className="w-4 h-4 text-emerald-400" /> };
      case 'services':
        return { text: "SaaS & PWA Engineering", icon: <Code2 className="w-4 h-4 text-purple-400" /> };
      case 'journey':
        return { text: "Career Odyssey", icon: <Sparkles className="w-4 h-4 text-rose-400" /> };
      case 'contact':
        return { text: "Let's Build Together!", icon: <Terminal className="w-4 h-4 text-cyan-400" /> };
      default:
        return { text: "Hello, I'm Rupesh!", icon: <Sparkles className="w-4 h-4 text-yellow-300" /> };
    }
  };

  const pose = getActionPose();

  return (
    <div className={`relative transition-transform duration-500 ${isHovered ? 'scale-105' : 'scale-100'}`}>
      {/* Speech bubble */}
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900/90 backdrop-blur-md border border-cyan-500/40 text-cyan-200 px-4 py-2 rounded-2xl shadow-2xl flex items-center gap-2 text-xs sm:text-sm font-medium animate-bounce z-20">
        {pose.icon}
        <span>{pose.text}</span>
        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 border-r border-b border-cyan-500/40 rotate-45" />
      </div>

      {/* Character Illustration / Avatar */}
      <div className="relative w-36 h-44 sm:w-48 sm:h-56 mx-auto flex flex-col items-center justify-end select-none">
        {/* Glow halo */}
        <div className="absolute bottom-6 w-28 h-28 bg-cyan-500/30 rounded-full blur-2xl animate-pulse" />

        {/* Character SVG Avatar */}
        <svg viewBox="0 0 200 240" className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
          {/* Body / Hoodie */}
          <path d="M 60 170 Q 100 150 140 170 L 160 220 Q 100 240 40 220 Z" fill="url(#hoodieGrad)" />
          
          {/* Hoodie Collar / Zipper */}
          <line x1="100" y1="162" x2="100" y2="210" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <polygon points="90,165 110,165 100,185" fill="#0ea5e9" />

          {/* Shoulders & Arms */}
          <path d="M 45 180 Q 30 200 35 220" stroke="#0284c7" strokeWidth="12" strokeLinecap="round" fill="none" />
          <path d="M 155 180 Q 170 200 165 220" stroke="#0284c7" strokeWidth="12" strokeLinecap="round" fill="none" />

          {/* Neck */}
          <rect x="88" y="130" width="24" height="35" rx="8" fill="#fcd34d" />

          {/* Head */}
          <circle cx="100" cy="95" r="38" fill="#fbbf24" />

          {/* Hair / Stylish Developer Hair */}
          <path d="M 62 85 Q 70 50 100 52 Q 130 50 138 85 Q 142 65 125 50 Q 100 40 75 50 Q 58 65 62 85 Z" fill="#1e293b" />
          <path d="M 75 55 Q 90 44 110 48 Q 125 55 130 70 Q 115 58 85 62 Z" fill="#334155" />

          {/* Cyber Visor / Glasses */}
          <rect x="72" y="82" width="56" height="18" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <line x1="80" y1="91" x2="120" y2="91" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" className="animate-pulse" />
          <circle cx="85" cy="91" r="3" fill="#22d3ee" />
          <circle cx="115" cy="91" r="3" fill="#22d3ee" />

          {/* Friendly Smile */}
          <path d="M 90 115 Q 100 124 110 115" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Floating Laptop in front */}
          <g transform="translate(60, 185)">
            <rect x="0" y="10" width="80" height="4" rx="2" fill="#94a3b8" />
            <polygon points="10,10 20,-15 60,-15 70,10" fill="#334155" />
            <polygon points="15,7 23,-12 57,-12 65,7" fill="#0f172a" />
            {/* Screen code lines */}
            <line x1="26" y1="-7" x2="42" y2="-7" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="26" y1="-3" x2="52" y2="-3" stroke="#34d399" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="26" y1="1" x2="38" y2="1" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* Gradients definition */}
          <defs>
            <linearGradient id="hoodieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0369a1" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating status dot */}
        <div className="absolute bottom-2 right-4 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-slate-900 animate-ping" />
        <div className="absolute bottom-2 right-4 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-slate-900" />
      </div>
    </div>
  );
};
