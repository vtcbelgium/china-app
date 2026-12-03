import {
  Component,
  inject,
  computed,
  signal
} from '@angular/core';

import { Profile } from '../../services/profile';
import { Zodiac } from '../../services/zodiac';

@Component({
  selector: 'app-share',
  imports: [],
  templateUrl: './share.html',
  styleUrl: './share.css'
})
export class Share {

  private profileService = inject(Profile);
  private zodiacService = inject(Zodiac);

  copied = signal(false);
  error = signal('');

  zodiac = computed(() => {

    const user = this.profileService.profile();

    if (!user) return null;

    return this.zodiacService.getZodiac(
      user.birthdate
    );

  });

  shareUrl = computed(() => {

    const result = this.zodiac();

    if (!result) return '';

    const url = new URL(window.location.href);

    url.search = '';
    url.hash = '';

    url.searchParams.set(
      'animal', result.animal.name
    );

    url.searchParams.set(
      'element', result.element
    );

    url.searchParams.set(
      'force', result.force
    );

    return url.toString();

  });

  sharedResult = this.readSharedResult();

  readSharedResult() {

    const params = new URLSearchParams(
      window.location.search
    );

    const animal = params.get('animal');
    const element = params.get('element');
    const force = params.get('force');

    const animals = [
      'Rat', 'Ox', 'Tiger', 'Rabbit',
      'Dragon', 'Snake', 'Horse', 'Goat',
      'Monkey', 'Rooster', 'Dog', 'Pig'
    ];

    const elements = [
      'Wood', 'Fire', 'Earth', 'Metal', 'Water'
    ];

    if (
      !animal || !animals.includes(animal) ||
      !element || !elements.includes(element) ||
      !force || !['Yin', 'Yang'].includes(force)
    ) {
      return null;
    }

    return { animal, element, force };

  }

  async copyLink() {

    this.copied.set(false);
    this.error.set('');

    try {

      await navigator.clipboard.writeText(
        this.shareUrl()
      );

      this.copied.set(true);

    } catch {

      this.error.set('Please copy the link manually.');

    }

  }

  whatsappUrl = computed(() => {

    const text = 'Discover my Chinese zodiac! '
      + this.shareUrl();

    return 'https://wa.me/?text='
      + encodeURIComponent(text);

  });

}