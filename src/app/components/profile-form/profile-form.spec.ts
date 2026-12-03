import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileForm } from './profile-form';

describe('ProfileForm', () => {

  let component: ProfileForm;
  let fixture: ComponentFixture<ProfileForm>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [ProfileForm]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileForm);
    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should accept a valid birthdate', () => {
    expect(component.isValidBirthdate('1990-05-15')).toBe(true);
  });

  it('should reject a future birthdate', () => {
    expect(component.isValidBirthdate('3030-02-23'))
      .toBe(false);
  });

  it('should reject an empty birthdate', () => {
    expect(component.isValidBirthdate(''))
      .toBe(false);
  });

  it('should reject an impossible birthdate', () => {
    expect(component.isValidBirthdate('2000-02-31'))
      .toBe(false);
  });

});