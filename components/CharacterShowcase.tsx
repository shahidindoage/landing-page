import React from 'react';
import { PERSONAS } from '../constants';
import { Icon } from './Icons';

const CharacterShowcase: React.FC = () => {
  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="mb-12 flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-6">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2 tracking-tight">Select Your Character</h2>
            <p className="text-slate-400 font-grotesk">Choose who writes your script.</p>
          </div>
          <div className="hidden md:block">
             <span className="text-xs font-mono text-indigo-500">SCROLL FOR MORE →</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PERSONAS.map((persona) => (
            <div 
              key={persona.id}
              className="group relative h-[500px] rounded-none overflow-hidden cursor-pointer border border-white/5 transition-all duration-500 hover:border-indigo-500/50 hover:z-10 hover:scale-105 hover:shadow-[0_0_50px_rgba(79,70,229,0.2)]"
            >
              {/* Image Background */}
              <img 
                src={persona.image} 
                alt={persona.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 saturate-0 group-hover:saturate-100"
              />
              
              {/* Cinematic Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${persona.gradient} opacity-80 group-hover:opacity-40 transition-all duration-500`}></div>

              {/* Movie Poster Text Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block px-2 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-widest text-white mb-2">
                    {persona.movieReference}
                  </span>
                  
                  <h3 className="text-3xl font-black text-white leading-none mb-2 uppercase font-grotesk">
                    {persona.name.split(' ').map((word, i) => (
                      <span key={i} className="block">{word}</span>
                    ))}
                  </h3>
                  
                  <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                    <div className="pt-4 border-t border-white/20 mt-4">
                      <p className="text-slate-200 text-sm italic font-serif leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        "{persona.quote}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Play Button Overlay on Hover */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/30">
                 <Icon name="play" className="w-6 h-6 fill-white text-white ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CharacterShowcase;