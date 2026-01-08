
import React from 'react';
import { PlaceInfo } from '../types';

interface PlaceCardProps {
  info: PlaceInfo | null;
  onClose: () => void;
  loading: boolean;
}

const PlaceCard: React.FC<PlaceCardProps> = ({ info, onClose, loading }) => {
  if (loading || !info) {
    return (
      <div className="fixed inset-y-0 right-0 w-full md:w-96 bg-amber-900/30 backdrop-blur-xl border-l border-amber-500/40 p-8 flex flex-col items-center justify-center text-amber-100 z-50">
        <div className="w-24 h-24 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-6"></div>
        <h2 className="text-2xl font-bold animate-pulse text-amber-100">Capturing the Past...</h2>
        <p className="text-amber-200/70 text-center">We're painting a magical picture and finding lost stories!</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[28rem] bg-stone-50 backdrop-blur-xl shadow-2xl overflow-y-auto z-50 transition-all duration-500 transform translate-x-0 border-l-8 border-amber-500">
      {/* Postcard Image Header */}
      <div className="relative h-64 w-full overflow-hidden bg-stone-200 shadow-inner">
        {info.generatedImageUrl ? (
          <img 
            src={info.generatedImageUrl} 
            alt={info.name}
            className="w-full h-full object-cover transition-opacity duration-1000 animate-in fade-in fill-mode-both"
          />
        ) : (
          <div className="flex items-center justify-center h-full text- stone-400">
             📸 Camera flash!
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/40 backdrop-blur-md transition-colors text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="absolute bottom-4 left-6 right-6">
          <h1 className="text-3xl font-black text-white drop-shadow-lg leading-tight">{info.name}</h1>
          <p className="text-amber-200 font-bold drop-shadow-md">{info.location} ✨</p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <section className="bg-white p-5 rounded-3xl border-2 border-stone-200 shadow-sm relative -mt-10 mx-2 z-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">📖</span>
            <span className="text-xs uppercase font-black text-amber-600 tracking-widest">Magic Story</span>
          </div>
          <p className="text-slate-700 leading-relaxed text-lg italic">
            "{info.story}"
          </p>
        </section>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-amber-100/50 p-4 rounded-3xl border border-amber-200/50">
            <h3 className="text-[10px] uppercase text-amber-700 font-black mb-1">Who built it?</h3>
            <p className="text-amber-900 font-bold text-lg">{info.builtBy}</p>
          </div>
          <div className="bg-blue-100/50 p-4 rounded-3xl border border-blue-200/50">
            <h3 className="text-[10px] uppercase text-blue-700 font-black mb-1">Its Birthday</h3>
            <p className="text-blue-900 font-bold text-lg">{info.age}</p>
          </div>
        </div>

        <section>
          <h3 className="text-sm uppercase tracking-widest text-stone-400 font-black mb-4 px-2">Top 3 Secrets 🤫</h3>
          <div className="space-y-3">
            {info.funFacts.map((fact, i) => (
              <div key={i} className="flex gap-4 items-start bg-white p-4 rounded-2xl border border-stone-100 shadow-sm transition-transform hover:scale-[1.02]">
                <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-black flex-shrink-0">
                  {i + 1}
                </div>
                <p className="text-slate-700 font-medium">{fact}</p>
              </div>
            ))}
          </div>
        </section>

        <button 
          onClick={onClose}
          className="w-full bg-stone-900 text-white py-5 rounded-3xl font-black text-xl hover:bg-amber-600 transition-all transform active:scale-95 shadow-xl mt-4"
        >
          Explore More! 🚀
        </button>
      </div>
    </div>
  );
};

export default PlaceCard;
