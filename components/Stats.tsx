import React from 'react';
import { STATS } from '../constants';

const Stats: React.FC = () => {
  return (
    <section className="py-20 bg-neutral-950 border-y border-white/5 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] opacity-20"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 reveal-on-scroll">
            <span className="text-indigo-500 font-mono text-xs tracking-widest uppercase">Box Office Records</span>
            <h2 className="text-4xl font-bold mt-2 text-white">The Numbers Don't Lie</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, index) => (
            <div key={index} className="text-center group reveal-on-scroll" style={{ transitionDelay: `${index * 100}ms` }}>
              <div className="text-5xl md:text-6xl font-black text-white mb-2 tracking-tighter group-hover:text-indigo-400 transition-colors duration-300">
                {stat.value}
              </div>
              <div className="h-px w-12 bg-indigo-500 mx-auto mb-4 group-hover:w-24 transition-all duration-500"></div>
              <div className="font-grotesk text-slate-400 uppercase text-sm tracking-widest">
                {stat.label}
              </div>
              <div className="text-indigo-500/50 text-xs font-mono mt-1">
                {stat.suffix}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;