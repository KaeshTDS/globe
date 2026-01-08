
import React from 'react';
import { CountryInfo } from '../types';

interface CountryCardProps {
  info: CountryInfo;
  onClose: () => void;
  loading: boolean;
}

const CountryCard: React.FC<CountryCardProps> = ({ info, onClose, loading }) => {
  if (loading) {
    return (
      <div className="fixed inset-y-0 right-0 w-full md:w-96 bg-white/10 backdrop-blur-xl border-l border-white/20 p-8 flex flex-col items-center justify-center text-white z-50">
        <div className="animate-bounce mb-4 text-6xl">🌍</div>
        <h2 className="text-2xl font-bold animate-pulse">Traveling to...</h2>
        <p className="text-white/60">Fetching cool facts!</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-96 bg-white/95 backdrop-blur-xl shadow-2xl p-6 overflow-y-auto z-50 transition-all duration-500 transform translate-x-0 border-l-4 border-yellow-400">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="flex flex-col items-center mb-6 mt-4">
        <span className="text-7xl mb-4 filter drop-shadow-md">{info.emoji}</span>
        <h1 className="text-4xl font-bold text-slate-800 text-center">{info.name}</h1>
        <div className="bg-yellow-100 text-yellow-800 px-4 py-1 rounded-full text-lg mt-2 font-medium">
          {info.greeting}!
        </div>
      </div>

      <div className="space-y-6">
        <section>
          <h3 className="text-sm uppercase tracking-widest text-slate-400 font-bold mb-2">The Capital</h3>
          <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <span className="text-3xl">🏛️</span>
            <span className="text-xl text-slate-700 font-semibold">{info.capital}</span>
          </div>
        </section>

        <section>
          <h3 className="text-sm uppercase tracking-widest text-slate-400 font-bold mb-2">Fun Facts!</h3>
          <ul className="space-y-3">
            {info.funFacts.map((fact, i) => (
              <li key={i} className="bg-blue-50 p-4 rounded-2xl border border-blue-100 text-slate-700 leading-relaxed relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-400"></div>
                {fact}
              </li>
            ))}
          </ul>
        </section>

        <div className="grid grid-cols-2 gap-4">
          <section className="bg-orange-50 p-4 rounded-2xl border border-orange-100">
            <h3 className="text-xs uppercase text-orange-400 font-bold mb-1">Yummy Food</h3>
            <p className="text-2xl mb-1">🥘</p>
            <p className="text-slate-700 font-medium">{info.food}</p>
          </section>
          <section className="bg-green-50 p-4 rounded-2xl border border-green-100">
            <h3 className="text-xs uppercase text-green-400 font-bold mb-1">Cool Animal</h3>
            <p className="text-2xl mb-1">🐾</p>
            <p className="text-slate-700 font-medium">{info.animal}</p>
          </section>
        </div>

        <button 
          onClick={onClose}
          className="w-full bg-slate-800 text-white py-4 rounded-2xl font-bold hover:bg-slate-700 transition-all transform active:scale-95 shadow-lg mt-8"
        >
          Keep Exploring! 🚀
        </button>
      </div>
    </div>
  );
};

export default CountryCard;
