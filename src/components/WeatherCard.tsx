'use client';

import { WeatherData } from '@/types/weather';
import Image from 'next/image';

interface WeatherCardProps {
  data: WeatherData;
}

export default function WeatherCard({ data }: WeatherCardProps) {
  const { location, current } = data;

  return (
    <div className="w-full max-w-4xl mx-auto weather-card-enter">
      <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-purple-600 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm">
        <div className="bg-white/10 backdrop-blur-md px-6 md:px-8 py-4 md:py-5 border-b border-white/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-1">{location.name}</h2>
              <p className="text-base md:text-lg text-white/80 flex items-center gap-2 justify-center md:justify-start">
                <span>📍</span>
                {location.region}, {location.country}
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-xs md:text-sm text-white/70">
                {new Date(location.localtime).toLocaleDateString('pt-BR', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}
              </p>
              <p className="text-xs md:text-sm text-white/70">
                {new Date(location.localtime).toLocaleTimeString('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>
        </div>
        <div className="px-6 md:px-8 py-6 md:py-8 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
          <div className="relative">
            <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full"></div>
            <Image
              src={`https:${current.condition.icon}`}
              alt={current.condition.text}
              width={120}
              height={120}
              className="w-24 h-24 md:w-32 md:h-32 drop-shadow-2xl relative z-10"
            />
          </div>
          <div className="text-white text-center md:text-left">
            <div className="flex items-start justify-center md:justify-start">
              <span className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
                {Math.round(current.temp_c)}
              </span>
              <span className="text-3xl md:text-4xl lg:text-5xl font-light mt-1 md:mt-2">°C</span>
            </div>
            <p className="text-xl md:text-2xl mt-2 md:mt-3 font-medium capitalize">{current.condition.text}</p>
            <p className="text-base md:text-lg text-white/70 mt-1">
              Sensação de {Math.round(current.feelslike_c)}°C
            </p>
          </div>
        </div>
        <div className="px-6 md:px-8 pb-6 md:pb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <div className="bg-white/15 backdrop-blur-md rounded-xl md:rounded-2xl p-4 md:p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="flex flex-col items-center text-center">
                <div className="text-3xl md:text-4xl mb-2">💧</div>
                <div className="text-xs md:text-sm text-white/70 mb-1">Umidade</div>
                <div className="text-2xl md:text-3xl font-bold text-white">{current.humidity}%</div>
              </div>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-xl md:rounded-2xl p-4 md:p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="flex flex-col items-center text-center">
                <div className="text-3xl md:text-4xl mb-2">💨</div>
                <div className="text-xs md:text-sm text-white/70 mb-1">Vento</div>
                <div className="text-2xl md:text-3xl font-bold text-white">{Math.round(current.wind_kph)}</div>
                <div className="text-xs text-white/60">km/h</div>
              </div>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-xl md:rounded-2xl p-4 md:p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="flex flex-col items-center text-center">
                <div className="text-3xl md:text-4xl mb-2">☀️</div>
                <div className="text-xs md:text-sm text-white/70 mb-1">Índice UV</div>
                <div className="text-2xl md:text-3xl font-bold text-white">{current.uv}</div>
                <div className="text-xs text-white/60">
                  {current.uv <= 2 ? 'Baixo' : current.uv <= 5 ? 'Moderado' : current.uv <= 7 ? 'Alto' : 'Muito Alto'}
                </div>
              </div>
            </div>
            <div className="bg-white/15 backdrop-blur-md rounded-xl md:rounded-2xl p-4 md:p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <div className="flex flex-col items-center text-center">
                <div className="text-3xl md:text-4xl mb-2">🌡️</div>
                <div className="text-xs md:text-sm text-white/70 mb-1">Sensação</div>
                <div className="text-2xl md:text-3xl font-bold text-white">{Math.round(current.feelslike_c)}°</div>
                <div className="text-xs text-white/60">Celsius</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}