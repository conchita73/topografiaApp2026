import { TestBed } from '@angular/core/testing';

import { MunuObraService } from './munu-obra.service';

describe('MunuObraService', () => {
  let service: MunuObraService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MunuObraService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
