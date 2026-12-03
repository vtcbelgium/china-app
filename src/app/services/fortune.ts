import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Fortune {

  private fortunes: Record<string, string[]> = {

    Rat: [
      'Your intelligence opens new doors.',
      'A clever decision brings new opportunities.',
      'Trust your natural curiosity.'
    ],

    Ox: [
      'Patience and determination lead to success.',
      'Your hard work will be rewarded.',
      'Stay strong and trust your abilities.'
    ],

    Tiger: [
      'Courage is your greatest strength.',
      'A new adventure awaits you.',
      'Trust your independent spirit.'
    ],

    Rabbit: [
      'Kindness creates harmony around you.',
      'Peace brings clarity to your thoughts.',
      'Your sensitivity is a gift.'
    ],

    Dragon: [
      'Your ambition inspires others.',
      'Great opportunities await the brave.',
      'Believe in your inner power.'
    ],

    Snake: [
      'Wisdom grows through reflection.',
      'Trust your intuition.',
      'Observe carefully before making decisions.'
    ],

    Horse: [
      'Freedom allows your spirit to grow.',
      'Your energy brings new possibilities.',
      'Follow your passion.'
    ],

    Goat: [
      'Creativity is your hidden strength.',
      'Find beauty in simple things.',
      'Your compassion makes a difference.'
    ],

    Monkey: [
      'Your curiosity leads to discovery.',
      'A creative solution is within reach.',
      'Embrace new challenges.'
    ],

    Rooster: [
      'Confidence brings new opportunities.',
      'Your attention to detail is valuable.',
      'Stay focused on your goals.'
    ],

    Dog: [
      'Loyalty and honesty are your greatest strengths.',
      'Trust the path you have chosen.',
      'Your reliability inspires those around you.'
    ],

    Pig: [
      'Generosity brings happiness.',
      'Enjoy the simple pleasures of life.',
      'Your kindness creates lasting friendships.'
    ]

  };

  getFortune(animal: string): string {

    const quotes = this.fortunes[animal];

    if (!quotes?.length) {
      return 'Good fortune awaits you.';
    }

    const index = Math.floor(
      Math.random() * quotes.length
    );

    return quotes[index];

  }

}