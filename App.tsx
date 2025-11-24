import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import CharacterShowcase from './components/CharacterShowcase';
import AdGenerator from './components/AdGenerator';
import Stats from './components/Stats';
import Process from './components/Process';
import Reviews from './components/Reviews';
import CinemaMarketing from './components/CinemaMarketing';
import BollywoodMarketing from './components/BollywoodMarketing';
import CustomCursor from './components/CustomCursor';
import { SERVICES, APP_NAME, LOGO_URL } from './constants';
import { Icon } from './components/Icons';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Reveal animations
      const reveals = document.querySelectorAll('.reveal-on-scroll');
      for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
          reveals[i].classList.add('is-visible');
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on initial load
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden selection:bg-indigo-500 selection:text-white">
      <CustomCursor />

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 interactive">
            <img 
              src={LOGO_URL} 
              alt={APP_NAME} 
              className="h-8 md:h-10 w-auto object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = `<span class="text-2xl font-bold tracking-[0.2em] font-grotesk">${APP_NAME}</span>`;
              }}
            />
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300 md:items-center">
            <a href="#" className="hover:text-white transition-colors uppercase tracking-wider text-xs interactive">Box Office</a>
            <a href="#process" className="hover:text-white transition-colors uppercase tracking-wider text-xs interactive">The Script</a>
            <a href="#services" className="hover:text-white transition-colors uppercase tracking-wider text-xs interactive">Production</a>
            <a href="#reviews" className="hover:text-white transition-colors uppercase tracking-wider text-xs interactive">Critics</a>
            <a href="#footer" className="bg-white text-black px-4 py-2 hover:bg-indigo-500 hover:text-white transition-all uppercase tracking-wider text-xs font-bold interactive">Contact Studio</a>
          </div>
          <button className="md:hidden interactive text-white">
            <Icon name="menu" />
          </button>
        </div>
      </nav>

      <main>
        <Hero />
        
        {/* Brand Marquee */}
        <div className="bg-neutral-950 border-y border-white/5 py-6 overflow-hidden">
           <div className="flex gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-500 justify-center flex-wrap px-6">
               {['GOOGLE PARTNER', 'META ADS', 'SHOPIFY EXPERTS', 'WORDPRESS', 'HUBSPOT'].map(brand => (
                   <span key={brand} className="text-xl font-serif font-bold tracking-widest">{brand}</span>
               ))}
           </div>
        </div>

        <CinemaMarketing />
        
        <BollywoodMarketing />

        <Stats />

        <Process />

        {/* Services Section */}
        <section id="services" className="py-32 bg-slate-950 relative">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
          <div className="container mx-auto px-6 relative z-10">
             <div className="text-center mb-20 reveal-on-scroll">
               <span className="text-indigo-500 font-mono text-xs tracking-widest uppercase">Production Values</span>
               <h2 className="text-4xl md:text-5xl font-bold mb-6 mt-2">Our Expertise</h2>
               <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {SERVICES.map((service, idx) => (
                   <div 
                      key={service.id} 
                      className="p-8 rounded-sm border border-white/5 bg-gradient-to-b from-white/5 to-transparent hover:border-indigo-500/50 hover:from-indigo-900/20 transition-all duration-500 group reveal-on-scroll interactive"
                      style={{ transitionDelay: `${idx * 100}ms` }}
                   >
                      <div className="w-12 h-12 bg-neutral-900 rounded-sm border border-white/10 flex items-center justify-center text-white mb-8 group-hover:bg-indigo-600 group-hover:border-indigo-500 group-hover:scale-110 transition-all duration-300">
                         <Icon name={service.iconName} />
                      </div>
                      <h3 className="text-xl font-bold mb-4 text-white group-hover:text-indigo-300 transition-colors">{service.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300">{service.description}</p>
                   </div>
                ))}
             </div>
          </div>
        </section>

        <div className="pt-20 text-center bg-black">
            <span className="text-indigo-500 font-mono text-xs tracking-widest uppercase">The Cast</span>
            <h2 className="text-4xl font-bold text-white mt-2 mb-4">Meet Our AI Writers</h2>
            <p className="text-slate-400 max-w-lg mx-auto">Select a persona to write your campaign script.</p>
        </div>
        <CharacterShowcase />

        <div id="reviews">
            <Reviews />
        </div>

        <div className="container mx-auto px-6 pt-20 text-center bg-neutral-950">
            <h2 className="text-3xl font-bold text-white mb-4">Try The IndoAge Scriptwriter</h2>
            <p className="text-slate-400">Generate professional ad copy using our trained personas.</p>
        </div>
        <AdGenerator />
      </main>

      <footer id="footer" className="bg-black border-t border-white/10 pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div>
                  <div className="flex items-center gap-2 mb-6">
                     <img 
                      src={LOGO_URL} 
                      alt={APP_NAME} 
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">
                      IndoAge: Where your brand is the star. We produce digital experiences that captivate, convert, and create legends.
                  </p>
              </div>
              
              <div>
                  <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Studio</h4>
                  <ul className="space-y-4 text-slate-500 text-sm">
                      <li className="hover:text-white cursor-pointer transition-colors interactive">Box Office</li>
                      <li className="hover:text-white cursor-pointer transition-colors interactive">Behind the Scenes</li>
                      <li className="hover:text-white cursor-pointer transition-colors interactive">Cast & Crew</li>
                      <li className="hover:text-white cursor-pointer transition-colors interactive">Casting Call</li>
                  </ul>
              </div>

              <div>
                  <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Production</h4>
                  <ul className="space-y-4 text-slate-500 text-sm">
                      <li className="hover:text-white cursor-pointer transition-colors interactive">Web Development</li>
                      <li className="hover:text-white cursor-pointer transition-colors interactive">SEO Optimization</li>
                      <li className="hover:text-white cursor-pointer transition-colors interactive">Social Media Marketing</li>
                      <li className="hover:text-white cursor-pointer transition-colors interactive">Branding & Identity</li>
                  </ul>
              </div>

              <div>
                  <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Bookings</h4>
                  <p className="text-slate-500 text-sm mb-4">Ready for your close-up?</p>
                  <div className="flex border border-white/20 p-1 bg-white/5">
                      <input type="email" placeholder="Email Address" className="bg-transparent text-white text-sm px-4 py-2 w-full outline-none placeholder-slate-600" />
                      <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 text-xs font-bold uppercase interactive">Audition</button>
                  </div>
              </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-600 text-xs">© 2024 IndoAge. All rights reserved.</p>
            <div className="flex gap-6">
               <a href="#" className="text-slate-600 hover:text-white interactive transition-colors">Facebook</a>
               <a href="#" className="text-slate-600 hover:text-white interactive transition-colors">Instagram</a>
               <a href="#" className="text-slate-600 hover:text-white interactive transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;