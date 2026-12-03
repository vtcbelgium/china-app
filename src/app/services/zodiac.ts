import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Zodiac {

  private animals = [
    { name: 'Rat', chinese: '鼠', icon: '🐀' },
    { name: 'Ox', chinese: '牛', icon: '🐂' },
    { name: 'Tiger', chinese: '虎', icon: '🐅' },
    { name: 'Rabbit', chinese: '兔', icon: '🐇' },
    { name: 'Dragon', chinese: '龙', icon: '🐉' },
    { name: 'Snake', chinese: '蛇', icon: '🐍' },
    { name: 'Horse', chinese: '马', icon: '🐎' },
    { name: 'Goat', chinese: '羊', icon: '🐐' },
    { name: 'Monkey', chinese: '猴', icon: '🐒' },
    { name: 'Rooster', chinese: '鸡', icon: '🐓' },
    { name: 'Dog', chinese: '狗', icon: '🐕' },
    { name: 'Pig', chinese: '猪', icon: '🐖' }
  ];

  private elements = [
    'Wood',
    'Fire',
    'Earth',
    'Metal',
    'Water'
  ];

  getZodiac(birthdate: string) {

    const birth = new Date(birthdate + 'T12:00:00Z');

    if (Number.isNaN(birth.getTime())) {
      return null;
    }

    const year = birth.getUTCFullYear();

    // Chinese kalender

    const formatter = new Intl.DateTimeFormat(
      'en-u-ca-chinese',
      {
        year: 'numeric',
        timeZone: 'UTC'
      }
    );

    const parts = formatter.formatToParts(birth);

    const yearPart = parts.find(
      part => String(part.type) === 'relatedYear'
    );

    if (!yearPart) {
      return null;
    }

    const chineseYear = Number(yearPart.value);

    // Dier berekenen

    const animalIndex =
      ((chineseYear - 4) % 12 + 12) % 12;

    // Element berekenen

    const elementIndex = Math.floor(
      ((chineseYear - 4) % 10 + 10) % 10 / 2
    );

    // Yin of Yang

    const force =
      chineseYear % 2 === 0 ? 'Yang' : 'Yin';

    // Leeftijd berekenen

    const today = new Date();

    let age = today.getFullYear() - year;

    const month = birth.getUTCMonth();
    const day = birth.getUTCDate();

    if (
      today.getMonth() < month ||
      (
        today.getMonth() === month &&
        today.getDate() < day
      )
    ) {
      age--;
    }

    if (age < 0) {
      return null;
    }

    return {
      animal: this.animals[animalIndex],
      element: this.elements[elementIndex],
      force: force,
      age: age,
      birthYear: year,
      chineseYear: chineseYear
    };

  }
}