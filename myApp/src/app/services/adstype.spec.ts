import { TestBed } from '@angular/core/testing';

import { AdsTypeService } from './ads-type.service';

describe('Ads', () => {
  let service: AdsTypeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdsTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
