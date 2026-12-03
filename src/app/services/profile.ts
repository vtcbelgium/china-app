import { Injectable, signal } from '@angular/core';

export interface UserProfile {
  name: string;
  birthdate: string;
  city: string;
}

@Injectable({
  providedIn: 'root'
})
export class Profile {

  private profileSignal = signal<UserProfile | null>(null);

  profile = this.profileSignal.asReadonly();

  setProfile(user: UserProfile) {
    this.profileSignal.set(user);
  }

}