import React from 'react';
import { CINEMA_MARKETING } from '../constants';
import { Icon } from './Icons';

const CinemaMarketing: React.FC = () => {
  return (
    <section className="py-24 bg-black relative overflow-hidden border-t border-white/5">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-900/10 to-transparent pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 reveal-on-scroll">
          <div>
             <span className="text-indigo-500 font-mono text-xs tracking-widest uppercase">Concept Art</span>
             <h2 className="text-4xl font-bold text-white mt-2">Cinema Classics Retold</h2>
             <p className="text-slate-400 mt-2">Applying Hollywood wisdom to your marketing strategy.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12">
          {CINEMA_MARKETING.map((item, index) => (
            <div 
              key={item.id} 
              className={`flex flex-col md:flex-row gap-8 items-center reveal-on-scroll ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Visual Side */}
              <div className="w-full md:w-1/2 relative group">
                <div className="absolute inset-0 bg-indigo-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative overflow-hidden rounded-sm border border-white/10">
                   <img 
                     src={item.image} 
                     alt={item.movieTitle}
                     className="w-full h-64 md:h-80 object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
                   />
                   <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 border border-white/20">
                      <span className="text-xs font-mono text-white uppercase tracking-wider">{item.movieTitle}</span>
                   </div>
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-3 mb-4">
                   <Icon name="play" className={`w-6 h-6 ${item.color}`} />
                   <span className={`font-mono text-sm uppercase tracking-widest ${item.color}`}>{item.marketingConcept}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4 italic leading-tight">
                  "{item.headline}"
                </h3>
                <p className="text-slate-400 leading-relaxed text-lg font-light mb-6 border-l-2 border-white/10 pl-4">
                  {item.description}
                </p>
                <button className="text-white text-sm uppercase tracking-widest hover:text-indigo-400 transition-colors flex items-center gap-2 group">
                  Read The Script <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CinemaMarketing;