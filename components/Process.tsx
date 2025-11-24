import React from 'react';
import { PROCESS } from '../constants';
import { Icon } from './Icons';

const Process: React.FC = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
        {/* Spotlight Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-900/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 reveal-on-scroll">
                <div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">The Pipeline</h2>
                    <p className="text-slate-400 max-w-md font-grotesk">From concept to premiere, our production process is designed for blockbuster results.</p>
                </div>
                <button className="mt-6 md:mt-0 px-8 py-3 border border-white/20 text-white hover:bg-white hover:text-black transition-all uppercase tracking-widest text-sm interactive flex items-center gap-2">
                    <Icon name="zap" className="w-4 h-4" /> Start Production
                </button>
            </div>

            <div className="relative">
                {/* Connecting Line */}
                <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent hidden md:block opacity-30"></div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {PROCESS.map((step, index) => (
                        <div key={index} className="relative group reveal-on-scroll" style={{ transitionDelay: `${index * 150}ms` }}>
                            {/* Number Badge */}
                            <div className="w-12 h-12 bg-neutral-900 border border-white/10 text-white font-mono flex items-center justify-center text-xl font-bold mb-6 relative z-10 group-hover:border-indigo-500 group-hover:text-indigo-500 transition-colors">
                                {step.step}
                            </div>
                            
                            {/* Content Card */}
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 h-full hover:bg-white/10 transition-all duration-500 hover:-translate-y-2">
                                <h3 className="text-xl font-bold text-white mb-1">{step.title}</h3>
                                <div className="text-xs font-mono text-indigo-400 uppercase mb-4">{step.subtitle}</div>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
};

export default Process;