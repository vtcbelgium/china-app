import {
  Component,
  inject,
  signal,
  computed,
  effect
} from '@angular/core';

import { Profile } from '../../services/profile';
import { Zodiac } from '../../services/zodiac';

import {
  Fortune as FortuneService
} from '../../services/fortune';

@Component({
  selector: 'app-fortune',
  imports: [],
  templateUrl: './fortune.html',
  styleUrl: './fortune.css'
})
export class Fortune {

  private profileService = inject(Profile);
  private zodiacService = inject(Zodiac);
  private fortuneService = inject(FortuneService);

  fortune = signal('');

  zodiac = computed(() => {

    const user = this.profileService.profile();

    if (!user) {
      return null;
    }

    return this.zodiacService.getZodiac(
      user.birthdate
    );

  });

  constructor() {

    effect(() => {
      this.generateFortune();
    });

  }

  generateFortune() {

    const zodiac = this.zodiac();

    if (!zodiac) {
      this.fortune.set('');
      return;
    }

    const quote = this.fortuneService.getFortune(
      zodiac.animal.name
    );

    this.fortune.set(quote);

  }

}