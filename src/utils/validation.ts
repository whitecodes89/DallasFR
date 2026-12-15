export const DAMAGE_TYPE_OPTIONS = [
  'Fire Damage',
  'Water Damage',
  'Flood Damage',
  'Burst Pipe Damage',
  'Other Reconstruction or Repair',
] as const;

export type DamageTypeOption = (typeof DAMAGE_TYPE_OPTIONS)[number];

export const PREFERRED_CONTACT_METHODS = ['Email', 'Phone', 'Either'] as const;

export type PreferredContactMethod = (typeof PREFERRED_CONTACT_METHODS)[number];

export interface ContactFormInput {
  name: string;
  email: string;
  phone: string;
  propertyLocation: string;
  damageType: string;
  projectDescription: string;
  preferredContactMethod: string;
  consentAccepted: boolean;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormInput, string>>;

export interface ValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
  sanitized: ContactFormInput;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function countPhoneDigits(phone: string): number {
  return phone.replace(/\D/g, '').length;
}

export function validateContactForm(input: ContactFormInput): ValidationResult {
  const sanitized: ContactFormInput = {
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    propertyLocation: input.propertyLocation.trim(),
    damageType: input.damageType.trim(),
    projectDescription: input.projectDescription.trim(),
    preferredContactMethod: input.preferredContactMethod.trim() || 'Email',
    consentAccepted: Boolean(input.consentAccepted),
  };

  const errors: ContactFormErrors = {};

  if (sanitized.name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!EMAIL_REGEX.test(sanitized.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = countPhoneDigits(sanitized.phone);
  if (phoneDigits < 10 || phoneDigits > 15) {
    errors.phone = 'Please enter a valid 10-digit US phone number.';
  }

  if (sanitized.propertyLocation.length < 2) {
    errors.propertyLocation =
      'Please enter the Dallas–Fort Worth city or ZIP code of the property.';
  }

  if (!DAMAGE_TYPE_OPTIONS.includes(sanitized.damageType as DamageTypeOption)) {
    errors.damageType = 'Please select the type of property damage.';
  }

  if (sanitized.projectDescription.length < 15) {
    errors.projectDescription =
      'Please describe the repair or reconstruction scope needed (at least 15 characters).';
  }

  if (!sanitized.consentAccepted) {
    errors.consentAccepted =
      'Please acknowledge the privacy notice before submitting your inquiry.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}
