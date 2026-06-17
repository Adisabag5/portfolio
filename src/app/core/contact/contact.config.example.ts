import { ContactInfo } from './contact-info';

/**
 * TEMPLATE — committed to the repo.
 *
 * Copy this file to `contact.config.ts` (same folder) and fill in real values.
 * `contact.config.ts` is git-ignored and is the local source of contact data;
 * provide it on each machine / CI via your secret manager.
 */
export const contactInfo: ContactInfo = {
  email: 'you@example.com',
  phoneDisplay: '000-000-0000',
  phoneE164: '+10000000000',
  location: 'City, Country',
  linkedInUrl: 'https://www.linkedin.com/in/your-handle',
};
