import { TestBed } from '@angular/core/testing';
import { Icon, IconName } from './icon';

const ALL_ICONS: readonly IconName[] = [
  'download',
  'arrow-right',
  'arrow-left',
  'github',
  'external-link',
  'angular',
  'node',
  'location',
  'phone',
  'mail',
  'linkedin',
  'gmail',
  'whatsapp',
  'phone-call',
  'sun',
  'moon',
];

async function render(name: IconName, size = 24) {
  const fixture = TestBed.createComponent(Icon);
  fixture.componentRef.setInput('name', name);
  fixture.componentRef.setInput('size', size);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('Icon', () => {
  it('renders the requested icon as an svg at the given size', async () => {
    const el = await render('angular', 28);
    const svg = el.querySelector('svg')!;

    expect(svg).toBeTruthy();
    expect(svg.getAttribute('aria-label')).toBe('Angular');
    expect(svg.style.width).toBe('28px');
  });

  it('has a non-empty @case for every IconName', async () => {
    const missing: string[] = [];

    for (const name of ALL_ICONS) {
      const el = await render(name);
      const svg = el.querySelector('svg');
      if (!svg || svg.children.length === 0) missing.push(name);
    }

    expect(missing).toEqual([]);
  });

  it('marks decorative icons aria-hidden and brand icons with a label', async () => {
    const decorative = (await render('arrow-right')).querySelector('svg')!;
    const brand = (await render('github')).querySelector('svg')!;

    expect(decorative.getAttribute('aria-hidden')).toBe('true');
    expect(brand.getAttribute('aria-label')).toBe('GitHub');
  });
});
