import { isPlatformBrowser } from '@angular/common';
import {
  computed,
  DestroyRef,
  DOCUMENT,
  effect,
  inject,
  Injectable,
  PLATFORM_ID,
  signal,
} from '@angular/core';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly preference = signal<Theme | null>(this.readPreference());
  private readonly systemTheme = signal<Theme>(this.readSystemTheme());

  readonly theme = computed<Theme>(() => this.preference() ?? this.systemTheme());
  readonly isDark = computed(() => this.theme() === 'dark');

  constructor() {
    this.watchSystemTheme();
    effect(() => this.apply(this.theme()));
  }

  toggle(): void {
    this.setTheme(this.isDark() ? 'light' : 'dark');
  }

  setTheme(theme: Theme): void {
    this.preference.set(theme);

    if (!this.isBrowser) return;

    try {
      this.document.defaultView?.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Safari private mode rejects writes; the theme still applies for this session.
    }
  }

  private readPreference(): Theme | null {
    if (!this.isBrowser) return null;

    try {
      const stored = this.document.defaultView?.localStorage.getItem(STORAGE_KEY);
      return stored === 'light' || stored === 'dark' ? stored : null;
    } catch {
      // Safari private mode rejects reads; fall back to the system preference.
      return null;
    }
  }

  private darkQuery(): MediaQueryList | null {
    const view = this.document.defaultView;
    return this.isBrowser && view?.matchMedia ? view.matchMedia(DARK_QUERY) : null;
  }

  private readSystemTheme(): Theme {
    return this.darkQuery()?.matches ? 'dark' : 'light';
  }

  private watchSystemTheme(): void {
    const query = this.darkQuery();
    if (!query) return;

    const onChange = (event: MediaQueryListEvent) =>
      this.systemTheme.set(event.matches ? 'dark' : 'light');

    query.addEventListener('change', onChange);
    this.destroyRef.onDestroy(() => query.removeEventListener('change', onChange));
  }

  private apply(theme: Theme): void {
    if (!this.isBrowser) return;

    const root = this.document.documentElement;
    root.dataset['theme'] = theme;

    const meta = this.document.querySelector('meta[name="theme-color"]');
    const bg = this.document.defaultView?.getComputedStyle(root).getPropertyValue('--bg').trim();
    if (meta && bg) meta.setAttribute('content', bg);
  }
}
