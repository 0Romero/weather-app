'use client';

import { useState } from 'react';
import SearchBar from '@/components/Searchbar';
import WeatherCard from '@/components/WeatherCard';
import Loading from '@/components/Loading';
import { WeatherData } from '@/types/weather';
import { getWeatherByCity, getWeatherByCoords } from '@/services/weatherApi';

export default function Home() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (city: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getWeatherByCity(city);
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar clima');
      setWeather(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocalização não é suportada pelo seu navegador');
      return;
    }

    setIsLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const data = await getWeatherByCoords(latitude, longitude);
          setWeather(data);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Erro ao buscar clima');
          setWeather(null);
        } finally {
          setIsLoading(false);
        }
      },
      () => {
        setError('Não foi possível obter sua localização');
        setIsLoading(false);
      }
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>
      <div className="container mx-auto px-4 py-6 md:py-8 relative z-10">
        <div className="text-center mb-6 md:mb-8">
          <div className="inline-block">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3 animate-gradient">
              Previsão do Tempo
            </h1>
            <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"></div>
          </div>
          <p className="text-gray-600 text-base md:text-lg mt-4 max-w-2xl mx-auto">
            Consulte a previsão do tempo em tempo real para qualquer cidade do mundo
          </p>
        </div>
        <SearchBar
          onSearch={handleSearch}
          onGetLocation={handleGetLocation}
          isLoading={isLoading}
        />
        <div className="mt-6 md:mt-8">
          {isLoading && <Loading />}
          {error && (
            <div className="max-w-2xl mx-auto bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-300 rounded-2xl px-6 py-4 shadow-xl animate-shake">
              <div className="flex items-start gap-4">
                <span className="text-2xl md:text-3xl">⚠️</span>
                <div>
                  <p className="font-bold text-red-800 text-base md:text-lg mb-1">Ops! Algo deu errado</p>
                  <p className="text-red-700 text-sm md:text-base">{error}</p>
                </div>
              </div>
            </div>
          )}
          {weather && !isLoading && <WeatherCard data={weather} />}
          {!weather && !isLoading && !error && (
            <div className="text-center py-12 md:py-16">
              <div className="inline-block">
                <div className="text-6xl md:text-8xl mb-4 md:mb-6 animate-bounce">🌤️</div>
                <h2 className="text-xl md:text-2xl font-semibold text-gray-700 mb-2 md:mb-3">
                  Pronto para começar?
                </h2>
                <p className="text-gray-500 text-base md:text-lg">
                  Digite uma cidade ou use sua localização para ver a previsão
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}