import { TestBed } from '@angular/core/testing';
import { ScrollService } from './scroll.service';

describe('ScrollService', () => {
  let service: ScrollService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ScrollService);
  });

  it('defaults to home, not scrolled', () => {
    expect(service.activeId()).toBe('home');
    expect(service.scrolled()).toBe(false);
  });

  it('updates the active section', () => {
    service.setActive('work');
    expect(service.activeId()).toBe('work');
  });
});
