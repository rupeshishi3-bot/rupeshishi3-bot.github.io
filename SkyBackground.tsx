import React from 'react';

interface SkyBackgroundProps {
  timeOfDay: 'morning' | 'day' | 'sunset' | 'night';
  scrollProgress: number;
}

export const SkyBackground: React.FC<SkyBackgroundProps> = ({ timeOfDay }) => {
  const getGradient = () => {
    switch (timeOfDay) {
      case 'morning':
        return 'from-amber-900 via-orange-600 to-sky-400';
      case 'day':
        return 'from-sky-400 via-blue-300 to-indigo-100';
      case 'sunset':
        return 'from-indigo-950 via-rose-600 to-amber-500';
      case 'night':
        return 'from-slate-950 via-indigo-950 to-purple-950';
    }
  };

  return (
    <div className={`fixed inset-0 -z-10 bg-gradient-to-b ${getGradient()} transition-colors duration-1000 overflow-hidden`}>
      {/* Sun / Moon celestial body */}
      <div className="absolute top-12 right-16 sm:right-32 pointer-events-none transition-all duration-1000">
        {timeOfDay === 'morning' && (
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-300 to-yellow-100 shadow-[0_0_60px_rgba(252,211,77,0.8)] animate-pulse" />
        )}
        {timeOfDay === 'day' && (
          <div className="w-20 h-20 rounded-full bg-yellow-200 shadow-[0_0_80px_rgba(254,240,138,0.9)]" />
        )}
        {timeOfDay === 'sunset' && (
          <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-orange-500 to-amber-200 shadow-[0_0_90px_rgba(249,115,22,0.7)] translate-y-4" />
        )}
        {timeOfDay === 'night' && (
          <div className="w-16 h-16 rounded-full bg-slate-100 shadow-[0_0_40px_rgba(241,245,249,0.8)] relative">
            <div className="absolute inset-0 rounded-full bg-slate-300 opacity-30 blur-sm" />
          </div>
        )}
      </div>

      {/* Floating Clouds (Day/Morning) */}
      {(timeOfDay === 'morning' || timeOfDay === 'day') && (
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-20 bg-white rounded-full blur-xl animate-[pulse_6s_ease-in-out_infinite]" />
          <div className="absolute top-40 right-1/4 w-96 h-24 bg-white rounded-full blur-2xl animate-[pulse_8s_ease-in-out_infinite]" />
          <div className="absolute top-96 left-1/3 w-80 h-20 bg-white rounded-full blur-xl animate-[pulse_7s_ease-in-out_infinite]" />
        </div>
      )}

      {/* Twinkling Stars (Night/Sunset) */}
      {(timeOfDay === 'night' || timeOfDay === 'sunset') && (
        <div className="absolute inset-0 opacity-60 pointer-events-none">
          <div className="absolute top-16 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-ping" />
          <div className="absolute top-32 left-1/6 w-1 h-1 bg-cyan-200 rounded-full animate-pulse" />
          <div className="absolute top-24 right-1/3 w-2 h-2 bg-yellow-100 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
          <div className="absolute top-48 right-1/6 w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          <div className="absolute top-64 left-1/2 w-1 h-1 bg-indigo-200 rounded-full animate-ping" style={{ animationDuration: '4s' }} />
          <div className="absolute top-80 right-1/4 w-2 h-2 bg-purple-200 rounded-full animate-pulse" />
        </div>
      )}

      {/* Ambient glowing code particles floating */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-10 font-mono text-xs text-cyan-300 animate-bounce">&lt;AI /&gt;</div>
        <div className="absolute top-1/2 right-12 font-mono text-xs text-amber-300 animate-pulse">&#123; code: true &#125;</div>
        <div className="absolute bottom-32 left-1/4 font-mono text-xs text-emerald-300 animate-bounce" style={{ animationDuration: '5s' }}>const dev = "Rupesh";</div>
      </div>
    </div>
  );
};
