import React, { useState } from 'react';
import { Sun, Sunset, Moon, Sunrise, Volume2, VolumeX, Menu, X, Code, Sparkles } from 'lucide-react';
import { PORTFOLIO_INFO } from '../data/portfolioData';

interface NavbarProps {
  timeOfDay: 'morning' | 'day' | 'sunset' | 'night';
  setTimeOfDay: (time: 'morning' | 'day' | 'sunset' | 'night') => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  timeOfDay,
  setTimeOfDay,
  soundEnabled,
  setSoundEnabled,
  activeSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/70 backdrop-blur-xl border-b border-white/10 shadow-2xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-105 transition-transform">
            <Code className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-white text-base sm:text-lg tracking-tight group-hover:text-cyan-300 transition-colors">
              {PORTFOLIO_INFO.name}
            </span>
            <span className="block text-xs text-cyan-400 font-mono tracking-wider">AI Developer</span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-md">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeSection === link.id
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/30'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Actions: Time of Day & Sound */}
        <div className="hidden sm:flex items-center gap-2">
          {/* Time of Day selector */}
          <div className="flex items-center bg-slate-900/80 border border-white/10 p-1 rounded-full">
            <button
              onClick={() => setTimeOfDay('morning')}
              title="Morning"
              className={`p-2 rounded-full transition-all ${timeOfDay === 'morning' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              <Sunrise className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTimeOfDay('day')}
              title="Daylight"
              className={`p-2 rounded-full transition-all ${timeOfDay === 'day' ? 'bg-sky-400 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              <Sun className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTimeOfDay('sunset')}
              title="Sunset"
              className={`p-2 rounded-full transition-all ${timeOfDay === 'sunset' ? 'bg-orange-500 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              <Sunset className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTimeOfDay('night')}
              title="Night"
              className={`p-2 rounded-full transition-all ${timeOfDay === 'night' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
            >
              <Moon className="w-4 h-4" />
            </button>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            title={soundEnabled ? "Disable UI Sounds" : "Enable UI Sounds"}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-white/10 px-6 py-6 space-y-4 backdrop-blur-2xl animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 pb-4 border-b border-white/10">
            <button
              onClick={() => setTimeOfDay('morning')}
              className={`flex items-center gap-2 p-2.5 rounded-xl text-sm font-medium ${timeOfDay === 'morning' ? 'bg-amber-500 text-slate-950' : 'bg-white/5 text-slate-300'}`}
            >
              <Sunrise className="w-4 h-4" /> Morning
            </button>
            <button
              onClick={() => setTimeOfDay('day')}
              className={`flex items-center gap-2 p-2.5 rounded-xl text-sm font-medium ${timeOfDay === 'day' ? 'bg-sky-400 text-slate-950' : 'bg-white/5 text-slate-300'}`}
            >
              <Sun className="w-4 h-4" /> Daylight
            </button>
            <button
              onClick={() => setTimeOfDay('sunset')}
              className={`flex items-center gap-2 p-2.5 rounded-xl text-sm font-medium ${timeOfDay === 'sunset' ? 'bg-orange-500 text-white' : 'bg-white/5 text-slate-300'}`}
            >
              <Sunset className="w-4 h-4" /> Sunset
            </button>
            <button
              onClick={() => setTimeOfDay('night')}
              className={`flex items-center gap-2 p-2.5 rounded-xl text-sm font-medium ${timeOfDay === 'night' ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-300'}`}
            >
              <Moon className="w-4 h-4" /> Night
            </button>
          </div>

          <div className="space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  activeSection === link.id
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
