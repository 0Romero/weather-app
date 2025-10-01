import { WeatherData } from '@/types/weather';

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
const BASE_URL = 'https://api.weatherapi.com/v1';

export const getWeatherByCity = async (city: string): Promise<WeatherData> => {
  if (!API_KEY) {
    throw new Error('API key não configurada');
  }

  const response = await fetch(
    `${BASE_URL}/current.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no&lang=pt`
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Erro ao buscar dados do clima');
  }

  return response.json();
};

export const getWeatherByCoords = async (lat: number, lon: number): Promise<WeatherData> => {
  if (!API_KEY) {
    throw new Error('API key não configurada');
  }

  const response = await fetch(
    `${BASE_URL}/current.json?key=${API_KEY}&q=${lat},${lon}&aqi=no&lang=pt`
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'Erro ao buscar dados do clima');
  }

  return response.json();
};