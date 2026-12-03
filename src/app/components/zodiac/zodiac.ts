import {
  Component,
  inject,
  computed
} from '@angular/core';

import { Profile } from '../../services/profile';

import {
  Zodiac as ZodiacService
} from '../../services/zodiac';

@Component({
  selector: 'app-zodiac',
  imports: [],
  templateUrl: './zodiac.html',
  styleUrl: './zodiac.css'
})
export class Zodiac {

  private profileService = inject(Profile);
  private zodiacService = inject(ZodiacService);

  profile = this.profileService.profile;

  result = computed(() => {

    const user = this.profile();

    if (!user) {
      return null;
    }

    return this.zodiacService.getZodiac(
      user.birthdate
    );

  });

}