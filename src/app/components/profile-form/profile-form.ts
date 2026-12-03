import { Component, signal, inject } from '@angular/core';

import {
  form,
  FormField,
  required,
  validate
} from '@angular/forms/signals';

import { Profile, UserProfile } from '../../services/profile';

@Component({
  selector: 'app-profile-form',
  imports: [FormField],
  templateUrl: './profile-form.html',
  styleUrl: './profile-form.css'
})
export class ProfileForm {

  private profileService = inject(Profile);

  get todayIso(): string {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  isValidBirthdate(value: string): boolean {

    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }

    const birth = new Date(value + 'T00:00:00Z');

    return !Number.isNaN(birth.getTime())
      && birth.toISOString().slice(0, 10) === value
      && value <= this.todayIso;
  }

  profile = signal<UserProfile>({
    name: '',
    birthdate: '',
    city: ''
  });

  profileForm = form(this.profile, (path) => {

    required(path.name);
    required(path.birthdate);
    required(path.city);

    validate(path.name, ({ value }) => {
      return value().trim()
        ? null
        : { kind: 'name', message: 'Enter a valid name.' };
    });

    validate(path.city, ({ value }) => {
      return value().trim()
        ? null
        : { kind: 'city', message: 'Enter a valid city.' };
    });

    validate(path.birthdate, ({ value }) => {
      return this.isValidBirthdate(value())
        ? null
        : {
            kind: 'birthdate',
            message: 'Enter a valid birthdate.'
          };
    });

  });

  submittedProfile = this.profileService.profile;

  onSubmit(event: Event) {

    event.preventDefault();

    const user = this.profile();

    if (
      this.profileForm().invalid() ||
      !this.isValidBirthdate(user.birthdate) ||
      !user.name.trim() ||
      !user.city.trim()
    ) {
      return;
    }

    this.profileService.setProfile({
      name: user.name.trim(),
      birthdate: user.birthdate,
      city: user.city.trim()
    });

  }
}