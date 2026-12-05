import { TestBed } from '@angular/core/testing';

import { ObsMapsService } from './obs-maps.service';

describe('ObsMapsService', () => {
  let service: ObsMapsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ObsMapsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
