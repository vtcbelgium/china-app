import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Zodiac } from './zodiac';

describe('Zodiac', () => {
  let component: Zodiac;
  let fixture: ComponentFixture<Zodiac>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Zodiac],
    }).compileComponents();

    fixture = TestBed.createComponent(Zodiac);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
