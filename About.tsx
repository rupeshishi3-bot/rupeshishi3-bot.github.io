import React from 'react';
import { PORTFOLIO_INFO } from '../data/portfolioData';
import { User, Cpu, Sparkles, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export const About: React.FC = () => {
  const highlights = [
    "AI-driven web applications & intelligent utility suites",
    "Modern frontend architecture with responsive design systems",
    "Progressive Web Apps (PWAs) with offline-first capabilities",
    "Precise prompt engineering & generative workflow design",
    "Clean, scalable JavaScript/TypeScript & modular codebases",
    "Seamless Firebase integrations & cloud deployments"
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider">
            <User className="w-3.5 h-3.5" /> About Me
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Digital Architect & AI Enthusiast
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            Blending engineering rigor with creative AI workflows to build the web of tomorrow.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left card: Bio & Philosophy */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10 backdrop-blur-xl shadow-2xl space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-cyan-400" />
              <span>The Developer Behind the Code</span>
            </h3>
            
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {PORTFOLIO_INFO.bio}
            </p>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Whether I am crafting <span className="text-cyan-300 font-semibold">ToolVerse AI</span>, designing progressive web applications, or engineering prompt pipelines, my focus is always on delivering exceptional speed, delightful user experiences, and robust functionality.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-3 bg-white/5 border border-white/5 p-3.5 rounded-2xl">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-200 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right card: Quick Info & Identity */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-gradient-to-br from-cyan-950/40 via-slate-900/80 to-purple-950/40 border border-cyan-500/30 rounded-3xl p-8 backdrop-blur-xl shadow-2xl space-y-6">
              <h4 className="text-xl font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                <span>Profile Snapshot</span>
              </h4>

              <div className="space-y-4 font-mono text-sm">
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-slate-400">Name:</span>
                  <span className="text-cyan-300 font-semibold">{PORTFOLIO_INFO.name}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-slate-400">Role:</span>
                  <span className="text-amber-300 font-semibold">AI Web Developer</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-slate-400">Location:</span>
                  <span className="text-slate-200">{PORTFOLIO_INFO.location}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-white/10">
                  <span className="text-slate-400">GitHub:</span>
                  <a href={PORTFOLIO_INFO.github} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline truncate max-w-[180px]">
                    rupeshishi3-bot
                  </a>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-400">Status:</span>
                  <span className="text-emerald-400 flex items-center gap-1.5 font-sans">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    Available
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all"
                >
                  Get in Touch with Rupesh
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
