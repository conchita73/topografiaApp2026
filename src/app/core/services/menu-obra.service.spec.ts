import { TestBed } from '@angular/core/testing';

import { MenuObraService } from './menu-obra.service';

describe('MenuObraService', () => {
  let service: MenuObraService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MenuObraService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
