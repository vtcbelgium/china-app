import {
  Component,
  signal,
  inject,
  DestroyRef
} from '@angular/core';

import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [DatePipe],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  currentTime = signal(new Date());

  private destroyRef = inject(DestroyRef);

  constructor() {

    const timer = setInterval(() => {

      this.currentTime.set(new Date());

    }, 1000);

    this.destroyRef.onDestroy(() => {
      clearInterval(timer);
    });

  }
}