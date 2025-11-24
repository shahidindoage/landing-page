import React from 'react';
import { REVIEWS } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section className="py-24 bg-neutral-950 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16 reveal-on-scroll">Critical Acclaim</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <div 
                key={index} 
                className="bg-black border border-white/10 p-8 relative group reveal-on-scroll hover:border-white/30 transition-colors"
                style={{ transitionDelay: `${index * 200}ms` }}
            >
                {/* Quotation Mark Decoration */}
                <div className="absolute top-4 right-6 text-6xl font-serif text-indigo-900 opacity-50">"</div>
                
                <div className="flex items-center gap-2 mb-4 text-amber-400">
                    {review.rating}
                </div>
                
                <p className="text-lg text-slate-200 font-serif italic mb-8 relative z-10">
                   "{review.quote}"
                </p>
                
                <div className="border-t border-white/10 pt-4 flex justify-between items-end">
                    <div>
                        <div className="font-bold text-white text-sm uppercase tracking-wider">{review.source}</div>
                        <div className="text-xs text-slate-500 font-mono mt-1">{review.author}</div>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;