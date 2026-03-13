import { TestBed } from '@angular/core/testing';

import { AdsService } from './ads';

describe('Ads', () => {
  let service: AdsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
