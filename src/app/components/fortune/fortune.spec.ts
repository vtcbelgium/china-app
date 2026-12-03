import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Fortune } from './fortune';

describe('Fortune', () => {
  let component: Fortune;
  let fixture: ComponentFixture<Fortune>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fortune],
    }).compileComponents();

    fixture = TestBed.createComponent(Fortune);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
