import { Injectable, inject } from '@angular/core';
import { CONTACT_INFO } from './contact-info';

/**
 * Single read-only surface for personal contact data + the links derived from
 * it. Components inject this instead of hardcoding any email / phone / profile.
 * The raw values come from the git-ignored `contact.config.ts` via DI.
 */
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly info = inject(CONTACT_INFO);

  readonly email = this.info.email;
  readonly phoneDisplay = this.info.phoneDisplay;
  readonly location = this.info.location;
  readonly linkedInUrl = this.info.linkedInUrl;

  readonly mailtoHref = `mailto:${this.info.email}`;
  readonly telHref = `tel:${this.info.phoneE164}`;
  readonly whatsappHref = `https://wa.me/${this.info.phoneE164.replace(/\D/g, '')}`;
}
