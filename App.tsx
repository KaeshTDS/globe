
import React, { useState, useCallback } from 'react';
import Globe from './components/Globe';
import CountryCard from './components/CountryCard';
import PlaceCard from './components/PlaceCard';
import { fetchCountryFacts, fetchPlaceFacts, generatePlaceImage } from './services/geminiService';
import { CountryInfo, HistoricalPlace, PlaceInfo } from './types';

const App: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<HistoricalPlace | null>(null);
  
  const [countryInfo, setCountryInfo] = useState<CountryInfo | null>(null);
  const [placeInfo, setPlaceInfo] = useState<PlaceInfo | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCountryClick = useCallback(async (name: string) => {
    setSelectedCountry(name);
    setSelectedPlace(null);
    setCountryInfo(null);
    setPlaceInfo(null);
    setLoading(true);
    setError(null);
    
    try {
      const info = await fetchCountryFacts(name);
      setCountryInfo(info);
    } catch (err) {
      console.error(err);
      setError("Oh no! The world is too big to learn everything at once. Try another country!");
    } finally {
      setLoading(false);
    }
  }, []);

  const handlePlaceClick = useCallback(async (place: HistoricalPlace) => {
    setSelectedPlace(place);
    setSelectedCountry(null);
    setCountryInfo(null);
    setPlaceInfo(null);
    setLoading(true);
    setError(null);
    
    try {
      // Fetch facts and generate image concurrently
      const [info, imageUrl] = await Promise.all([
        fetchPlaceFacts(place.name, place.country),
        generatePlaceImage(place.name)
      ]);
      
      setPlaceInfo({
        ...info,
        generatedImageUrl: imageUrl
      });
    } catch (err) {
      console.error(err);
      setError("The time machine hit a bump! Try clicking another picture.");
    } finally {
      setLoading(false);
    }
  }, []);

  const closeOverlay = () => {
    setSelectedCountry(null);
    setSelectedPlace(null);
    setCountryInfo(null);
    setPlaceInfo(null);
    setError(null);
  };

  return (
    <div className="h-screen w-screen bg-[#020617] relative overflow-hidden flex flex-col">
      {/* Header UI */}
      <header className="absolute top-0 left-0 w-full p-6 z-20 flex justify-between items-center pointer-events-none">
        <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 pointer-events-auto shadow-2xl">
          <h1 className="text-2xl font-black text-white flex items-center gap-2">
            <span className="text-3xl animate-pulse">🌏</span> GeoExplorer Kids
          </h1>
        </div>
        
        <div className="hidden md:flex gap-4 pointer-events-auto">
          <div className="bg-amber-400 text-stone-900 px-6 py-3 rounded-full font-black shadow-2xl transform -rotate-2 border-b-4 border-amber-600 active:translate-y-1 transition-all">
            Tap the Photos! 📸✨
          </div>
        </div>
      </header>

      {/* Main Content (Globe) */}
      <main className="flex-1 w-full h-full">
        <Globe 
          onCountryClick={handleCountryClick} 
          onPlaceClick={handlePlaceClick}
          selectedCountry={selectedCountry}
          selectedPlaceId={selectedPlace?.id || null}
        />
      </main>

      {/* Overlays */}
      {(selectedCountry || (loading && selectedCountry)) && (
        <CountryCard 
          info={countryInfo!} 
          onClose={closeOverlay} 
          loading={loading}
        />
      )}

      {(selectedPlace || (loading && selectedPlace)) && (
        <PlaceCard 
          info={placeInfo} 
          onClose={closeOverlay} 
          loading={loading}
        />
      )}

      {/* Error Toast */}
      {error && (
        <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-50 bg-red-600 text-white px-8 py-4 rounded-3xl shadow-2xl font-black flex items-center gap-3 border-b-4 border-red-800 animate-bounce">
          <span>😵</span> {error}
          <button onClick={() => setError(null)} className="ml-4 hover:scale-110 p-1">✕</button>
        </div>
      )}

      {/* Decorative Elements */}
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
};

export default App;
