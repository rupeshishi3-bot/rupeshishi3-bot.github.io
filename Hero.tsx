import React from 'react';
import { ArrowRight, Github, Sparkles, Terminal, Download, ExternalLink } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/portfolioData';
import { CharacterAvatar } from './CharacterAvatar';

interface HeroProps {
  currentSection: string;
}

export const Hero: React.FC<HeroProps> = ({ currentSection }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Typography & CTAs */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left z-10">
          {/* Status badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium backdrop-blur-md shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>{PORTFOLIO_INFO.status}</span>
          </div>

          {/* Main Title */}
          <div className="space-y-2">
            <h2 className="text-lg sm:text-xl font-mono text-cyan-300 tracking-wider">
              HELLO, I AM
            </h2>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-none drop-shadow-lg">
              {PORTFOLIO_INFO.name}
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-semibold bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-300 bg-clip-text text-transparent">
              {PORTFOLIO_INFO.title}
            </p>
          </div>

          {/* Tagline */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
            {PORTFOLIO_INFO.tagline}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all flex items-center gap-3 group"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold backdrop-blur-md transition-all hover:scale-105 flex items-center gap-2"
            >
              <Terminal className="w-5 h-5 text-cyan-400" />
              <span>Contact Me</span>
            </button>

            <a
              href={PORTFOLIO_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white backdrop-blur-md transition-all hover:scale-105"
              title="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

          {/* Quick stats counter */}
          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-md text-center">
              <span className="block text-2xl sm:text-3xl font-extrabold text-cyan-400">15+</span>
              <span className="text-xs text-slate-300 font-medium">AI Tools & Apps</span>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-md text-center">
              <span className="block text-2xl sm:text-3xl font-extrabold text-amber-400">100%</span>
              <span className="text-xs text-slate-300 font-medium">Responsive UI</span>
            </div>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl backdrop-blur-md text-center">
              <span className="block text-2xl sm:text-3xl font-extrabold text-emerald-400">5+</span>
              <span className="text-xs text-slate-300 font-medium">Major Systems</span>
            </div>
          </div>
        </div>

        {/* Right column: Animated Character Avatar & Cinematic Stage */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
            {/* Background glowing rings */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 blur-3xl animate-pulse" />
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-cyan-500/20 animate-[spin_20s_linear_infinite]" />
            <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-purple-500/20 animate-[spin_15s_linear_infinite_reverse]" />

            {/* Character */}
            <CharacterAvatar currentSection={currentSection} />
          </div>
        </div>
      </div>
    </section>
  );
};
