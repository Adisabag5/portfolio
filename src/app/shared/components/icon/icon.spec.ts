import { TestBed } from '@angular/core/testing';
import { Icon } from './icon';

describe('Icon', () => {
  it('renders the requested icon as an svg at the given size', async () => {
    const fixture = TestBed.createComponent(Icon);
    fixture.componentRef.setInput('name', 'angular');
    fixture.componentRef.setInput('size', 28);
    await fixture.whenStable();

    const svg = fixture.nativeElement.querySelector('svg');
    expect(svg).toBeTruthy();
    expect(svg.getAttribute('aria-label')).toBe('Angular');
    expect(svg.style.width).toBe('28px');
  });
});
