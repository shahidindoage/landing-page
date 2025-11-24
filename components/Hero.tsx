import React from 'react';
import { Icon } from './Icons';
import { LOGO_URL, APP_NAME } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
         {/* Spotlight effect */}
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black"></div>
         
         {/* Film Grain Overlay */}
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-screen pointer-events-none"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 mb-8 border border-white/10 bg-white/5 rounded-full px-4 py-1 backdrop-blur-md animate-fade-in-up">
           <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
           <span className="text-xs font-grotesk tracking-[0.2em] uppercase text-white/60">Now Showing: Your Success</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 font-serif tracking-tighter leading-tight animate-fade-in-up delay-100">
          "WITH GREAT BRANDING <br />
          <span className="text-indigo-500">COMES GREAT ROI."</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-grotesk font-light tracking-wide leading-relaxed animate-fade-in-up delay-200">
          Frankly, my dear, we don't give a damn about vanity metrics. We care about box office results. We combine cinematic storytelling with blockbuster data strategies.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-6 animate-fade-in-up delay-300">
          <a 
            href="#generator"
            className="group relative px-10 py-5 bg-white text-black font-bold text-lg tracking-widest uppercase transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] clip-path-ticket"
          >
            <span className="relative z-10 flex items-center gap-3">
               <Icon name="play" className="w-5 h-5" /> ACTION!
            </span>
            <div className="absolute inset-0 bg-indigo-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
          </a>
          
          <a href="#services" className="px-10 py-5 bg-transparent border border-white/20 text-white/80 hover:text-white hover:border-white hover:bg-white/5 transition-all font-grotesk uppercase tracking-widest text-sm flex items-center gap-2">
            <Icon name="search" className="w-4 h-4" /> View Trailer
          </a>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black to-transparent"></div>
    </section>
  );
};

export default Hero;