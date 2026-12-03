import {
  Component,
  inject,
  signal,
  computed,
  effect
} from '@angular/core';

import { Profile } from '../../services/profile';

import {
  Weather as WeatherService,
  WeatherData
} from '../../services/weather';

@Component({
  selector: 'app-weather',
  imports: [],
  templateUrl: './weather.html',
  styleUrl: './weather.css'
})
export class Weather {

  private profileService = inject(Profile);
  private weatherService = inject(WeatherService);

  profile = this.profileService.profile;

  weather = signal<WeatherData | null>(null);
  loading = signal(false);
  error = signal('');

  city = computed(() => this.profile()?.city.trim() ?? '');
condition = computed(() => {

  const code = this.weather()?.weatherCode;

  switch (code) {

    case 0:
      return { text: 'Clear sky', icon: '☀️' };

    case 1:
    case 2:
      return { text: 'Partly cloudy', icon: '🌤️' };

    case 3:
      return { text: 'Cloudy', icon: '☁️' };

    case 45:
    case 48:
      return { text: 'Foggy', icon: '🌫️' };

    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
      return { text: 'Rainy', icon: '🌧️' };

    case 71:
    case 73:
    case 75:
    case 77:
      return { text: 'Snowy', icon: '❄️' };

    case 80:
    case 81:
    case 82:
      return { text: 'Rain showers', icon: '🌦️' };

    case 85:
    case 86:
      return { text: 'Snow showers', icon: '🌨️' };

    case 95:
    case 96:
    case 99:
      return { text: 'Thunderstorm', icon: '⛈️' };

    default:
      return { text: 'Unknown', icon: '❔' };
  }

});
weatherImage = computed(() => {

  const images: Record<string, string> = {
    'Clear sky': 'clear',
    'Partly cloudy': 'partly-cloudy',
    'Cloudy': 'cloudy',
    'Foggy': 'fog',
    'Rainy': 'rain',
    'Snowy': 'snow',
    'Rain showers': 'rain',
    'Snow showers': 'snow',
    'Thunderstorm': 'thunder'
  };

  return images[this.condition().text] ?? 'unknown';

});  
constructor() {

    effect((onCleanup) => {

      const city = this.city();

      if (!city) return;

      const controller = new AbortController();

      onCleanup(() => controller.abort());

      this.loadWeather(city, controller.signal);

    });

  }

  async loadWeather(city: string, request: AbortSignal) {

    this.loading.set(true);
    this.error.set('');
    this.weather.set(null);

    try {

      const result =
        await this.weatherService.getWeather(city, request);

      if (!request.aborted) {
        this.weather.set(result);
      }

    } catch (error) {

      if (!request.aborted) {
        this.error.set('Unable to load weather');
      }

    } finally {

      if (!request.aborted) {
        this.loading.set(false);
      }

    }

  }
}