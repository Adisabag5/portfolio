import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

type ChangeListener = (event: MediaQueryListEvent) => void;

function stubMatchMedia(prefersDark: boolean) {
  const listeners = new Set<ChangeListener>();
  let matches = prefersDark;

  const query = {
    get matches() {
      return matches;
    },
    addEventListener: (_: string, listener: ChangeListener) => listeners.add(listener),
    removeEventListener: (_: string, listener: ChangeListener) => listeners.delete(listener),
  };

  define('matchMedia', () => query);

  return {
    emit(dark: boolean) {
      matches = dark;
      listeners.forEach((listener) => listener({ matches: dark } as MediaQueryListEvent));
    },
  };
}

function stubStorage(seed?: string) {
  const store = new Map<string, string>();
  if (seed !== undefined) store.set('theme', seed);

  define('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
  });

  return store;
}

function stubUnwritableStorage() {
  define('localStorage', {
    getItem: () => null,
    setItem: () => {
      throw new Error('denied');
    },
  });
}

function define(key: string, value: unknown) {
  Object.defineProperty(window, key, { value, configurable: true, writable: true });
}

function create(): ThemeService {
  return TestBed.inject(ThemeService);
}

describe('ThemeService', () => {
  beforeEach(() => {
    delete document.documentElement.dataset['theme'];
  });

  it('follows the system preference when nothing is stored', () => {
    stubStorage();
    stubMatchMedia(true);

    expect(create().theme()).toBe('dark');
  });

  it('prefers an explicitly stored theme over the system preference', () => {
    stubStorage('light');
    stubMatchMedia(true);

    const service = create();

    expect(service.theme()).toBe('light');
    expect(service.isDark()).toBe(false);
  });

  it('ignores a stored value that is not a theme', () => {
    stubStorage('purple');
    stubMatchMedia(false);

    expect(create().theme()).toBe('light');
  });

  it('toggles, persists the choice and stamps data-theme on the root element', () => {
    const store = stubStorage();
    stubMatchMedia(false);
    const service = create();

    service.toggle();
    TestBed.tick();

    expect(service.theme()).toBe('dark');
    expect(store.get('theme')).toBe('dark');
    expect(document.documentElement.dataset['theme']).toBe('dark');

    service.toggle();
    TestBed.tick();

    expect(service.theme()).toBe('light');
    expect(store.get('theme')).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
  });

  it('tracks live system changes while no explicit choice has been made', () => {
    stubStorage();
    const media = stubMatchMedia(false);
    const service = create();

    expect(service.theme()).toBe('light');

    media.emit(true);
    expect(service.theme()).toBe('dark');
  });

  it('stops following the system once the user picks a theme', () => {
    stubStorage();
    const media = stubMatchMedia(false);
    const service = create();

    service.setTheme('light');
    media.emit(true);

    expect(service.theme()).toBe('light');
  });

  it('falls back to light when the environment has no matchMedia', () => {
    stubStorage();
    define('matchMedia', undefined);

    expect(create().theme()).toBe('light');
  });

  it('still applies the theme when localStorage rejects writes', () => {
    stubUnwritableStorage();
    stubMatchMedia(false);
    const service = create();

    service.setTheme('dark');
    TestBed.tick();

    expect(service.theme()).toBe('dark');
    expect(document.documentElement.dataset['theme']).toBe('dark');
  });
});
