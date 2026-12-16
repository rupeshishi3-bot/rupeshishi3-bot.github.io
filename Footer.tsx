import React from 'react';
import { PORTFOLIO_INFO } from '../data/portfolioData';
import { Code, Github, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950/90 border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        {/* Logo & Info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <Code className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-white text-base tracking-tight">
              {PORTFOLIO_INFO.name}
            </span>
            <span className="block text-xs text-cyan-400 font-mono tracking-wider">{PORTFOLIO_INFO.title}</span>
          </div>
        </div>

        {/* Copyright & Made with */}
        <div className="text-xs text-slate-400 font-mono flex items-center gap-2">
          <span>&copy; {new Date().getFullYear()} Rupesh Bhagwan Ishi. All rights reserved.</span>
        </div>

        {/* Social Link */}
        <div className="flex items-center gap-4">
          <a
            href={PORTFOLIO_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
            title="GitHub Repository"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
