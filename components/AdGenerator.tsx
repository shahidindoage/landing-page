import React, { useState } from 'react';
import { PERSONAS } from '../constants';
import { generateAdCopy } from '../services/geminiService';
import { Icon } from './Icons';

const AdGenerator: React.FC = () => {
  const [product, setProduct] = useState('');
  const [audience, setAudience] = useState('');
  const [selectedPersona, setSelectedPersona] = useState(PERSONAS[0].id);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleGenerate = async () => {
    if (!product || !audience) return;
    setLoading(true);
    setResult('');
    
    const adCopy = await generateAdCopy(product, audience, selectedPersona);
    setResult(adCopy);
    setLoading(false);
  };

  const currentPersona = PERSONAS.find(p => p.id === selectedPersona);

  return (
    <div id="generator" className="py-24 bg-neutral-950 relative overflow-hidden border-t border-white/10">
      {/* Ambient Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 max-w-7xl mx-auto items-stretch">
          
          {/* Left: Control Panel */}
          <div className="w-full lg:w-5/12 flex flex-col">
            <h2 className="text-4xl font-bold text-white mb-2 uppercase tracking-wider">The Writers' Room</h2>
            <p className="text-slate-500 font-grotesk mb-8">Input your briefing. Select your star. Get the script.</p>

            <div className="space-y-6 flex-grow">
              {/* Product Input */}
              <div className="group">
                <label className="block text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">01. The Product</label>
                <input
                  type="text"
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  placeholder="What are we selling?"
                  className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white placeholder-white/20 focus:border-indigo-500 focus:outline-none transition-colors font-grotesk"
                />
              </div>

              {/* Audience Input */}
              <div className="group">
                <label className="block text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">02. The Audience</label>
                <input
                  type="text"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  placeholder="Who is watching?"
                  className="w-full bg-transparent border-b border-white/20 py-4 text-xl text-white placeholder-white/20 focus:border-indigo-500 focus:outline-none transition-colors font-grotesk"
                />
              </div>

              {/* Persona Selector */}
              <div>
                <label className="block text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4">03. The Director</label>
                <div className="grid grid-cols-2 gap-3">
                  {PERSONAS.map(p => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPersona(p.id)}
                      className={`flex items-center p-3 border transition-all duration-300 text-left ${
                        selectedPersona === p.id
                          ? `border-indigo-500 bg-indigo-500/10 text-white`
                          : 'border-white/10 bg-white/5 text-slate-400 hover:bg-white/10'
                      }`}
                    >
                      <img src={p.image} alt={p.name} className="w-8 h-8 rounded object-cover mr-3 grayscale" />
                      <div>
                        <div className="text-xs font-bold uppercase">{p.title}</div>
                        <div className="text-[10px] opacity-60">{p.movieReference}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !product || !audience}
              className={`mt-8 w-full py-6 font-bold text-xl uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${
                loading || !product || !audience
                  ? 'bg-white/5 text-white/20 cursor-not-allowed'
                  : 'bg-white text-black hover:bg-indigo-500 hover:text-white hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]'
              }`}
            >
              {loading ? (
                <>
                  <Icon name="sparkles" className="animate-spin" />
                  WRITING SCRIPT...
                </>
              ) : (
                <>
                  PRODUCE SCRIPT
                </>
              )}
            </button>
          </div>

          {/* Right: The Script (Output) */}
          <div className="w-full lg:w-7/12 relative">
            {/* Cinema Screen Frame */}
            <div className={`h-full rounded-sm relative border-x-[10px] border-t-[10px] border-neutral-900 bg-black shadow-2xl overflow-hidden flex flex-col`}>
              
              {/* Top Bar (Film Strip) */}
              <div className="bg-neutral-900 p-2 flex justify-between items-center border-b border-white/5">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-xs font-mono text-white/30 uppercase">Scene 001 • Take 01</div>
              </div>

              {/* The "Screen" Content */}
              <div className="relative flex-grow p-12 flex items-center justify-center bg-[#111]">
                 {/* Gradient Ambient Light based on persona */}
                 <div className={`absolute inset-0 bg-gradient-to-br ${currentPersona?.gradient} opacity-20`}></div>
                 
                 <div className="relative z-10 max-w-lg w-full">
                    {result ? (
                      <div className="animate-fade-in-up">
                        <div className="font-mono text-indigo-400 text-sm mb-4 uppercase tracking-widest border-b border-indigo-500/30 pb-2">
                          Script By: {currentPersona?.name}
                        </div>
                        <div className="font-serif text-2xl md:text-3xl leading-relaxed text-white/90 italic">
                          "{result}"
                        </div>
                        <div className="mt-8 flex justify-end">
                           <div className="text-xs font-mono text-white/40 border border-white/20 px-2 py-1">
                             CUT! PRINT IT.
                           </div>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center opacity-30">
                         <Icon name="pen-tool" className="w-16 h-16 mx-auto mb-4" />
                         <p className="font-mono text-sm uppercase tracking-widest">Standby for direction...</p>
                      </div>
                    )}
                 </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -right-4 -bottom-4 w-24 h-24 border-r border-b border-indigo-500/30"></div>
            <div className="absolute -left-4 -top-4 w-24 h-24 border-l border-t border-white/10"></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdGenerator;