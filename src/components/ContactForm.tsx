import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  DAMAGE_TYPE_OPTIONS,
  PREFERRED_CONTACT_METHODS,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormInput,
} from '../utils/validation';

interface ContactFormProps {
  initialDamageType?: string;
}

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | {
      status: 'delivered';
      data: ContactFormInput;
    }
  | {
      status: 'unconfigured_endpoint';
      data: ContactFormInput;
    }
  | {
      status: 'network_error';
      message: string;
    };

export function ContactForm({ initialDamageType = '' }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    email: '',
    phone: '',
    propertyLocation: '',
    damageType: initialDamageType,
    projectDescription: '',
    preferredContactMethod: 'Email',
    consentAccepted: false,
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: 'idle',
  });
  const [copied, setCopied] = useState(false);

  const handleFieldChange = <K extends keyof ContactFormInput>(
    field: K,
    value: ContactFormInput[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmission({ status: 'submitting' });

    const { mode, endpointUrl } = SITE_CONFIG.formIntegration;

    if (mode === 'webhook' && endpointUrl) {
      try {
        const response = await fetch(endpointUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(validation.sanitized),
        });

        if (!response.ok) {
          setSubmission({
            status: 'network_error',
            message: `The form service responded with status ${response.status}. Please try again or reach out using the contact details listed on this page.`,
          });
          return;
        }

        setSubmission({ status: 'delivered', data: validation.sanitized });
      } catch {
        setSubmission({
          status: 'network_error',
          message:
            'Unable to reach the configured inquiry endpoint. Please check your connection and try again.',
        });
      }
      return;
    }

    // Transparently inform the user that no backend endpoint is configured yet
    setSubmission({
      status: 'unconfigured_endpoint',
      data: validation.sanitized,
    });
  };

  const handleCopySummary = async (data: ContactFormInput) => {
    const summaryText = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Property Location: ${data.propertyLocation}`,
      `Type of Damage: ${data.damageType}`,
      `Preferred Contact Method: ${data.preferredContactMethod}`,
      `Project Description: ${data.projectDescription}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      propertyLocation: '',
      damageType: '',
      projectDescription: '',
      preferredContactMethod: 'Email',
      consentAccepted: false,
    });
    setErrors({});
    setSubmission({ status: 'idle' });
  };

  if (
    submission.status === 'delivered' ||
    submission.status === 'unconfigured_endpoint'
  ) {
    const isDelivered = submission.status === 'delivered';

    return (
      <div
        role="status"
        className="bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className={`w-6 h-6 shrink-0 mt-0.5 ${
              isDelivered ? 'text-emerald-700' : 'text-amber-gold'
            }`}
            aria-hidden="true"
          />
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-navy-900">
              {isDelivered
                ? 'Project Inquiry Received'
                : 'Inquiry Validated — Form Delivery Endpoint Not Yet Connected'}
            </h3>
            <p className="text-sm text-charcoal-700 leading-relaxed">
              {isDelivered
                ? 'Thank you for sharing your residential reconstruction details. A representative will review your project scope and follow up via your preferred contact method.'
                : 'Your project inquiry passed validation, but this preview website does not yet have a live email or CRM delivery endpoint connected. To avoid misleading confirmation, no message was transmitted externally.'}
            </p>
          </div>
        </div>

        <div className="bg-canvas border border-hairline rounded-md p-5 space-y-2 text-sm text-charcoal-700">
          <p className="font-semibold text-navy-900 mb-2">
            Submitted Inquiry Summary
          </p>
          <p>
            <span className="font-medium text-charcoal-900">Name:</span>{' '}
            {submission.data.name}
          </p>
          <p>
            <span className="font-medium text-charcoal-900">Email:</span>{' '}
            {submission.data.email}
          </p>
          <p>
            <span className="font-medium text-charcoal-900">Phone:</span>{' '}
            {submission.data.phone}
          </p>
          <p>
            <span className="font-medium text-charcoal-900">
              Property Location:
            </span>{' '}
            {submission.data.propertyLocation}
          </p>
          <p>
            <span className="font-medium text-charcoal-900">
              Type of Damage:
            </span>{' '}
            {submission.data.damageType}
          </p>
          <p>
            <span className="font-medium text-charcoal-900">
              Preferred Contact:
            </span>{' '}
            {submission.data.preferredContactMethod}
          </p>
          <p>
            <span className="font-medium text-charcoal-900">
              Project Description:
            </span>{' '}
            {submission.data.projectDescription}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => handleCopySummary(submission.data)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-hairline bg-surface text-sm font-medium text-navy-900 hover:bg-surface-muted transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>Copied Summary</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Inquiry Summary</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={resetForm}
            className="px-4 py-2.5 rounded-md bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors"
          >
            Start Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass = (hasError: boolean) =>
    `w-full px-3.5 py-2.5 rounded-md bg-surface border text-sm text-charcoal-900 placeholder:text-charcoal-500 transition-colors focus:outline-2 focus:outline-offset-0 ${
      hasError
        ? 'border-red-600 focus:outline-red-600'
        : 'border-hairline focus:border-navy-900 focus:outline-navy-900'
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface border border-hairline rounded-md p-6 sm:p-8 space-y-6"
    >
      <div className="space-y-1.5 border-b border-hairline pb-4">
        <h2 className="text-xl sm:text-2xl font-bold text-navy-900">
          Request a Reconstruction Estimate
        </h2>
        <p className="text-sm text-charcoal-700">
          Share your property location and repair scope. We respond during
          standard business hours to schedule an initial project consultation.
        </p>
      </div>

      {submission.status === 'network_error' && (
        <div
          role="alert"
          className="p-4 rounded-md bg-red-50 border border-red-200 flex items-start gap-2.5 text-sm text-red-800"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{submission.message}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-navy-900"
          >
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            value={formData.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            placeholder="Your full name"
            className={inputClass(Boolean(errors.name))}
          />
          {errors.name && (
            <p className="text-xs text-red-700" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-navy-900"
          >
            Email Address <span className="text-red-700">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            value={formData.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            placeholder="you@example.com"
            className={inputClass(Boolean(errors.email))}
          />
          {errors.email && (
            <p className="text-xs text-red-700" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-phone"
            className="block text-sm font-medium text-navy-900"
          >
            Phone Number <span className="text-red-700">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            value={formData.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            placeholder="(214) 000-0000"
            className={inputClass(Boolean(errors.phone))}
          />
          {errors.phone && (
            <p className="text-xs text-red-700" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-location"
            className="block text-sm font-medium text-navy-900"
          >
            Property Location (City or ZIP) <span className="text-red-700">*</span>
          </label>
          <input
            id="contact-location"
            name="propertyLocation"
            type="text"
            required
            aria-invalid={Boolean(errors.propertyLocation)}
            value={formData.propertyLocation}
            onChange={(e) =>
              handleFieldChange('propertyLocation', e.target.value)
            }
            placeholder="e.g., Plano, TX 75024"
            className={inputClass(Boolean(errors.propertyLocation))}
          />
          {errors.propertyLocation && (
            <p className="text-xs text-red-700" role="alert">
              {errors.propertyLocation}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-damage-type"
            className="block text-sm font-medium text-navy-900"
          >
            Type of Damage <span className="text-red-700">*</span>
          </label>
          <select
            id="contact-damage-type"
            name="damageType"
            required
            aria-invalid={Boolean(errors.damageType)}
            value={formData.damageType}
            onChange={(e) => handleFieldChange('damageType', e.target.value)}
            className={inputClass(Boolean(errors.damageType))}
          >
            <option value="">Select damage category...</option>
            {DAMAGE_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.damageType && (
            <p className="text-xs text-red-700" role="alert">
              {errors.damageType}
            </p>
          )}
        </div>

        <fieldset className="space-y-1.5">
          <legend className="block text-sm font-medium text-navy-900">
            Preferred Contact Method
          </legend>
          <div className="flex items-center gap-4 pt-2">
            {PREFERRED_CONTACT_METHODS.map((method) => (
              <label
                key={method}
                className="inline-flex items-center gap-2 text-sm text-charcoal-700 cursor-pointer"
              >
                <input
                  type="radio"
                  name="preferredContactMethod"
                  value={method}
                  checked={formData.preferredContactMethod === method}
                  onChange={(e) =>
                    handleFieldChange('preferredContactMethod', e.target.value)
                  }
                  className="w-4 h-4 accent-navy-900"
                />
                <span>{method}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-description"
          className="block text-sm font-medium text-navy-900"
        >
          Project Description <span className="text-red-700">*</span>
        </label>
        <textarea
          id="contact-description"
          name="projectDescription"
          rows={4}
          required
          aria-invalid={Boolean(errors.projectDescription)}
          value={formData.projectDescription}
          onChange={(e) =>
            handleFieldChange('projectDescription', e.target.value)
          }
          placeholder="Describe affected rooms, current status (for example, whether plumbing or initial drying is complete), and any insurance adjuster coordination notes."
          className={inputClass(Boolean(errors.projectDescription))}
        />
        {errors.projectDescription && (
          <p className="text-xs text-red-700" role="alert">
            {errors.projectDescription}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label className="flex items-start gap-3 text-xs text-charcoal-700 leading-relaxed cursor-pointer">
          <input
            id="contact-consent"
            type="checkbox"
            checked={formData.consentAccepted}
            onChange={(e) =>
              handleFieldChange('consentAccepted', e.target.checked)
            }
            className="mt-0.5 w-4 h-4 accent-navy-900 shrink-0"
          />
          <span>
            I understand that submitting this inquiry requests a consultation for
            residential reconstruction or repair services (not 24/7 emergency
            dispatch) and agree to the{' '}
            <Link
              to="/privacy-policy"
              className="underline text-navy-900 hover:text-amber-gold"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consentAccepted && (
          <p className="text-xs text-red-700" role="alert">
            {errors.consentAccepted}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submission.status === 'submitting'}
          className="px-6 py-3.5 rounded-md bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 disabled:opacity-60 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-900"
        >
          {submission.status === 'submitting'
            ? 'Submitting...'
            : 'Submit Project Inquiry'}
        </button>

        <p className="text-xs text-charcoal-500">
          Inquiries are validated locally until a live delivery endpoint is
          connected.
        </p>
      </div>
    </form>
  );
}
