import { InjectionToken } from '@angular/core';

/**
 * Shape of the personal contact data the site renders. The actual values live
 * in `contact.config.ts`, which is git-ignored and treated as a local secret
 * (see `contact.config.example.ts` for the template).
 *
 * Note: anything rendered to the browser is public by nature — this keeps the
 * values out of source control and swappable per-deploy, not truly secret.
 */
export interface ContactInfo {
  readonly email: string;
  readonly phoneDisplay: string; // human format, e.g. "052-702-1356"
  readonly phoneE164: string; // dialable, e.g. "+972527021356"
  readonly location: string; // e.g. "Tel Aviv, Israel"
  readonly linkedInUrl: string;
}

export const CONTACT_INFO = new InjectionToken<ContactInfo>('CONTACT_INFO');
