import { TestBed } from '@angular/core/testing';
import { Fortune } from './fortune';

describe('Fortune', () => {
  let service: Fortune;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Fortune);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
