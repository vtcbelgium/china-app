import { Injectable } from '@angular/core';

export interface WeatherData {
  city: string;
  temperature: number;
  windSpeed: number;
  weatherCode: number;
}

@Injectable({
  providedIn: 'root'
})
export class Weather {

  async getWeather(
    city: string,
    signal?: AbortSignal
  ): Promise<WeatherData> {

    // API 1: stad zoeken

    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`,
      { signal }
    );

    if (!geoResponse.ok) {
      throw new Error('Location request failed');
    }

    const geoData = await geoResponse.json();

    if (!geoData.results?.length) {
      throw new Error('City not found');
    }

    const location = geoData.results[0];

    // API 2: weer ophalen

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code,wind_speed_10m&timezone=auto`,
      { signal }
    );

    if (!weatherResponse.ok) {
      throw new Error('Weather request failed');
    }

    const weatherData = await weatherResponse.json();

    return {
      city: location.name,
      temperature: weatherData.current.temperature_2m,
      windSpeed: weatherData.current.wind_speed_10m,
      weatherCode: weatherData.current.weather_code
    };
  }
}