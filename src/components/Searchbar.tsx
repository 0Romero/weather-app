'use client';

import { useState } from 'react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  onGetLocation: () => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, onGetLocation, isLoading }: SearchBarProps) {
  const [city, setCity] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="relative group">
          <div className={`absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity ${isFocused ? 'opacity-50' : ''}`}></div>
          
          <div className="relative flex gap-3 bg-white rounded-2xl shadow-xl p-2">
            <div className="flex-1 flex items-center gap-3 px-4">
              <span className="text-2xl">🔍</span>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Digite o nome de uma cidade..."
                className="flex-1 py-4 bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none text-lg"
                disabled={isLoading}
              />
            </div>
            
            <button
              type="submit"
              disabled={isLoading || !city.trim()}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-300 flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Buscando...
                </>
              ) : (
                <>
                  <span>Buscar</span>
                  <span>→</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      <button
        onClick={onGetLocation}
        disabled={isLoading}
        className="w-full px-6 py-5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-xl hover:shadow-2xl hover:scale-[1.02] disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-300 flex items-center justify-center gap-3 group"
      >
        <span className="text-2xl group-hover:scale-110 transition-transform">📍</span>
        <span className="text-lg">Usar Minha Localização Atual</span>
      </button>
    </div>
  );
}