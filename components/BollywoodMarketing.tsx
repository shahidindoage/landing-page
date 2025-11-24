import React from 'react';
import { BOLLYWOOD_MARKETING } from '../constants';
import { Icon } from './Icons';

const BollywoodMarketing: React.FC = () => {
  return (
    <section className="py-24 bg-neutral-950 relative overflow-hidden border-t border-white/5">
      {/* Decorative Gold Gradient */}
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-amber-900/10 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 reveal-on-scroll">
          <div>
             <span className="text-amber-500 font-mono text-xs tracking-widest uppercase">Desi Swag</span>
             <h2 className="text-4xl font-bold text-white mt-2">Bollywood Blockbusters</h2>
             <p className="text-slate-400 mt-2">Dialogues that defined generations, strategies that define brands.</p>
          </div>
          <div className="hidden md:block">
            <div className="w-24 h-1 bg-amber-600"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BOLLYWOOD_MARKETING.map((item, index) => (
            <div 
              key={item.id} 
              className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-500 reveal-on-scroll hover:-translate-y-2"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="aspect-video overflow-hidden relative">
                 <img 
                    src={item.image} 
                    alt={item.movieTitle}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                 
                 <div className="absolute top-4 right-4">
                    <span className="bg-amber-500 text-black text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-sm">{item.movieTitle}</span>
                 </div>
              </div>

              <div className="p-8 relative">
                  <div className="flex items-center gap-2 mb-3">
                     <Icon name="sparkles" className={`w-4 h-4 ${item.color}`} />
                     <span className={`text-xs font-mono uppercase tracking-widest ${item.color}`}>{item.marketingConcept}</span>
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-white mb-4 italic">
                     "{item.headline}"
                  </h3>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                     {item.description}
                  </p>

                  <div className="w-full h-px bg-white/10 group-hover:bg-amber-500/50 transition-colors"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BollywoodMarketing;