import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm, countPhoneDigits } from './validation';

test('countPhoneDigits extracts numeric digits accurately', () => {
  assert.equal(countPhoneDigits('(214) 555-0142'), 10);
  assert.equal(countPhoneDigits('+1 817-555-0199'), 11);
  assert.equal(countPhoneDigits('abc'), 0);
});

test('validateContactForm rejects empty submission with field-specific errors', () => {
  const result = validateContactForm({
    name: '',
    email: 'invalid-email',
    phone: '123',
    propertyLocation: '',
    damageType: '',
    projectDescription: 'short',
    preferredContactMethod: 'Email',
    consentAccepted: false,
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.propertyLocation);
  assert.ok(result.errors.damageType);
  assert.ok(result.errors.projectDescription);
  assert.ok(result.errors.consentAccepted);
});

test('validateContactForm accepts complete valid residential inquiry', () => {
  const result = validateContactForm({
    name: '  Jordan Taylor  ',
    email: 'jordan@example.com',
    phone: '(214) 555-0188',
    propertyLocation: 'Plano, TX 75024',
    damageType: 'Burst Pipe Damage',
    projectDescription:
      'Attic supply line burst; plumber completed pipe repair and drywall/flooring reconstruction is needed in two rooms.',
    preferredContactMethod: 'Phone',
    consentAccepted: true,
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.name, 'Jordan Taylor');
  assert.equal(result.sanitized.damageType, 'Burst Pipe Damage');
});
