import React, { useState } from 'react';
import { SKILLS, Skill } from '../data/portfolioData';
import { Sparkles, Code, Layout, Smartphone, Palette, Cpu, Database, GitBranch, Layers, Briefcase, Globe, Workflow } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Frontend', 'AI & Prompting', 'Architecture & Tools', 'UI/UX'];

  const filteredSkills = selectedCategory === 'All'
    ? SKILLS
    : SKILLS.filter(s => s.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return <Layout className="w-6 h-6 text-cyan-400" />;
      case 'Code': return <Code className="w-6 h-6 text-blue-400" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-teal-400" />;
      case 'Palette': return <Palette className="w-6 h-6 text-purple-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-amber-400" />;
      case 'Database': return <Database className="w-6 h-6 text-emerald-400" />;
      case 'GitBranch': return <GitBranch className="w-6 h-6 text-rose-400" />;
      case 'Layers': return <Layers className="w-6 h-6 text-indigo-400" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-yellow-400" />;
      case 'Globe': return <Globe className="w-6 h-6 text-cyan-300" />;
      case 'Workflow': return <Workflow className="w-6 h-6 text-violet-400" />;
      default: return <Sparkles className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Skills Constellation
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Technical Expertise & Capabilities
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-base sm:text-lg">
            A robust toolkit cultivated through hands-on development of AI systems, SaaS products, and responsive web architectures.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 scale-105'
                  : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl shadow-xl hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                    {getIcon(skill.iconName)}
                  </div>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    {skill.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="pt-6 space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">Proficiency</span>
                  <span className="text-cyan-300 font-semibold">{skill.level}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
