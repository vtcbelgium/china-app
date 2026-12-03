import { Component, inject } from '@angular/core';

import { Header } from './components/header/header';
import { ProfileForm } from './components/profile-form/profile-form';
import { Weather } from './components/weather/weather';
import { Zodiac } from './components/zodiac/zodiac';
import { Fortune } from './components/fortune/fortune';
import { Share } from './components/share/share';

import { Profile } from './services/profile';

@Component({
  selector: 'app-root',
  imports: [
    Header,
    ProfileForm,
    Weather,
    Zodiac,
    Fortune,
    Share
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private profileService = inject(Profile);

  profile = this.profileService.profile;

}