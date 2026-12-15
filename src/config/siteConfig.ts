/**
 * Central Business Configuration
 *
 * Update this single file when the official company name, domain, phone number,
 * email address, physical office location, service-area commitments, or form
 * backend endpoint are finalized.
 *
 * Business Accuracy Note:
 * Home Again is a residential property reconstruction and repair contractor.
 * It does NOT provide 24/7 emergency response, water extraction, or mitigation.
 */

const RAW_BASE_URL =
  typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.BASE_URL
    : '/';
const BASE_URL = RAW_BASE_URL.endsWith('/') ? RAW_BASE_URL : `${RAW_BASE_URL}/`;

export function resolveAssetPath(relativePath: string): string {
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${BASE_URL}${cleanPath}`;
}

export interface ServiceAreaConfig {
  id: string;
  name: string;
  county: string;
  confirmed: boolean;
  regionLabel: string;
  notes: string;
  mapCoords: { x: number; y: number };
}

export interface TestimonialPlaceholder {
  id: string;
  projectType: string;
  communityLabel: string;
  placeholderQuote: string;
  reviewerLabel: string;
  isPlaceholder: true;
}

export interface GalleryPlaceholderItem {
  id: string;
  category: 'fire' | 'water' | 'flood' | 'rebuilding';
  categoryLabel: string;
  title: string;
  scopeSummary: string;
  imageUrl?: string;
  imageAlt?: string;
  isIllustrativeConcept: boolean;
}

export const SITE_CONFIG = {
  company: {
    provisionalName: 'Home Again',
    isProvisionalBrand: true,
    legalEntityPlaceholder: '[Legal Business Name — Pending Confirmation]',
    tagline: 'Residential Property Reconstruction & Repair',
    region: 'Dallas–Fort Worth, Texas',
    canonicalBaseUrl: '', // Set to final production origin e.g. "https://yourdomain.com" when selected
  },
  contact: {
    // Leave phone/email empty until real business contact details are confirmed.
    // When populated, click-to-call (tel:) and mailto: links activate automatically.
    phoneDisplay: '[Phone Number — To Be Confirmed]',
    phoneHref: '', // e.g. "+12145550199"
    emailDisplay: '[Contact Email — To Be Confirmed]',
    emailHref: '', // e.g. "estimates@yourdomain.com"
    addressDisplay: '[Office / Mailing Address — To Be Confirmed, Dallas–Fort Worth, TX]',
    hoursDisplay: '[Business Hours — Standard Weekday Appointment Hours To Be Confirmed]',
    googleMapsEmbedUrl: '', // Set verified Google Maps embed URL when office address is confirmed
  },
  social: {
    // Populate verified profile URLs once confirmed
    facebookUrl: '',
    instagramUrl: '',
    linkedinUrl: '',
    googleBusinessProfileUrl: '',
  },
  formIntegration: {
    /**
     * Form Integration Point:
     * Set `mode` to 'webhook' and provide `endpointUrl` (e.g., Formspree, Resend API route,
     * or custom CRM webhook) to deliver inquiries externally.
     * While `mode` is 'unconfigured', the form validates all fields and displays a transparent
     * inquiry summary without falsely claiming email delivery occurred.
     */
    mode: 'unconfigured' as 'unconfigured' | 'webhook',
    endpointUrl: '',
  },
  images: {
    logoHorizontal: resolveAssetPath('src/assets/images/official_logo_horizontal.jpg'),
    hero: resolveAssetPath('src/assets/images/hero_rebuilt_home_1797348183779.jpg'),
    fire: resolveAssetPath('src/assets/images/service_fire_reconstruction_1797348184481.jpg'),
    water: resolveAssetPath('src/assets/images/service_water_repair_1797348184011.jpg'),
    flood: resolveAssetPath('src/assets/images/service_flood_repair_1797348184614.jpg'),
    pipe: resolveAssetPath('src/assets/images/service_pipe_repair_1797348185061.jpg'),
    craftsmanship: resolveAssetPath('src/assets/images/about_craftsmanship_1797348185648.jpg'),
  },
  serviceAreas: [
    {
      id: 'dallas',
      name: 'Dallas',
      county: 'Dallas County',
      confirmed: false,
      regionLabel: 'Central & North Dallas',
      notes: 'Proposed service area for residential fire, water, flood, and burst pipe reconstruction.',
      mapCoords: { x: 64, y: 52 },
    },
    {
      id: 'fort-worth',
      name: 'Fort Worth',
      county: 'Tarrant County',
      confirmed: false,
      regionLabel: 'West Metroplex',
      notes: 'Proposed service area for residential property repair and interior rebuilding.',
      mapCoords: { x: 24, y: 56 },
    },
    {
      id: 'arlington',
      name: 'Arlington',
      county: 'Tarrant County',
      confirmed: false,
      regionLabel: 'Mid-Cities Corridor',
      notes: 'Proposed mid-cities coverage between Fort Worth and Dallas.',
      mapCoords: { x: 41, y: 60 },
    },
    {
      id: 'plano',
      name: 'Plano',
      county: 'Collin County',
      confirmed: false,
      regionLabel: 'North Central Corridor',
      notes: 'Proposed residential reconstruction coverage across Collin County neighborhoods.',
      mapCoords: { x: 68, y: 31 },
    },
    {
      id: 'frisco',
      name: 'Frisco',
      county: 'Collin & Denton Counties',
      confirmed: false,
      regionLabel: 'Northern Growth Corridor',
      notes: 'Proposed coverage for residential structural and interior rebuild projects.',
      mapCoords: { x: 60, y: 18 },
    },
    {
      id: 'irving',
      name: 'Irving',
      county: 'Dallas County',
      confirmed: false,
      regionLabel: 'Central Metroplex',
      notes: 'Proposed residential repair and reconstruction coverage in central Dallas County.',
      mapCoords: { x: 52, y: 49 },
    },
    {
      id: 'mckinney',
      name: 'McKinney',
      county: 'Collin County',
      confirmed: false,
      regionLabel: 'Northeast Metroplex',
      notes: 'Proposed residential reconstruction coverage in northern Collin County.',
      mapCoords: { x: 75, y: 16 },
    },
    {
      id: 'garland',
      name: 'Garland',
      county: 'Dallas County',
      confirmed: false,
      regionLabel: 'Northeast Dallas County',
      notes: 'Proposed residential repair coverage across northeast Dallas County.',
      mapCoords: { x: 77, y: 44 },
    },
    {
      id: 'grand-prairie',
      name: 'Grand Prairie',
      county: 'Dallas & Tarrant Counties',
      confirmed: false,
      regionLabel: 'Mid-Cities South',
      notes: 'Proposed service coverage for residential repairs following water or fire events.',
      mapCoords: { x: 49, y: 63 },
    },
    {
      id: 'denton',
      name: 'Denton',
      county: 'Denton County',
      confirmed: false,
      regionLabel: 'North Metroplex',
      notes: 'Proposed northern metroplex residential reconstruction service area.',
      mapCoords: { x: 41, y: 14 },
    },
  ] as ServiceAreaConfig[],
  galleryPlaceholders: [
    {
      id: 'sample-fire',
      category: 'fire',
      categoryLabel: 'Fire-Damaged Home Reconstruction',
      title: 'Open-Concept Living & Kitchen Rebuild (Sample Concept)',
      scopeSummary: 'Placeholder slot for verified structural framing, drywall, cabinetry, and interior finish reconstruction after fire damage.',
      imageUrl: resolveAssetPath('src/assets/images/service_fire_reconstruction_1797348184481.jpg'),
      imageAlt: 'Illustrative architectural concept of a reconstructed residential living room and kitchen with white oak cabinetry',
      isIllustrativeConcept: true,
    },
    {
      id: 'sample-water',
      category: 'water',
      categoryLabel: 'Water-Damaged Interior Repairs',
      title: 'Kitchen Flooring, Millwork & Cabinetry Repair (Sample Concept)',
      scopeSummary: 'Placeholder slot for verified subfloor, hardwood flooring, wainscoting, and kitchen rebuild photography.',
      imageUrl: resolveAssetPath('src/assets/images/service_water_repair_1797348184011.jpg'),
      imageAlt: 'Illustrative architectural concept of a newly repaired residential kitchen with oak flooring and shaker cabinets',
      isIllustrativeConcept: true,
    },
    {
      id: 'sample-flood',
      category: 'flood',
      categoryLabel: 'Flood-Damaged Property Repairs',
      title: 'Ground-Level Living Area & Trim Reconstruction (Sample Concept)',
      scopeSummary: 'Placeholder slot for verified ground-floor drywall, baseboard, door, and flooring replacement after flooding.',
      imageUrl: resolveAssetPath('src/assets/images/service_flood_repair_1797348184614.jpg'),
      imageAlt: 'Illustrative architectural concept of a rebuilt residential family room and foyer with limestone tile floors',
      isIllustrativeConcept: true,
    },
    {
      id: 'sample-rebuilding',
      category: 'rebuilding',
      categoryLabel: 'Residential Renovation & Rebuilding',
      title: 'Primary Bath & Hallway Finish Carpentry (Sample Concept)',
      scopeSummary: 'Placeholder slot for verified before-and-after residential reconstruction documentation from completed DFW projects.',
      imageUrl: resolveAssetPath('src/assets/images/service_pipe_repair_1797348185061.jpg'),
      imageAlt: 'Illustrative architectural concept of a reconstructed bathroom and hallway with custom vanity and stone shower',
      isIllustrativeConcept: true,
    },
  ] as GalleryPlaceholderItem[],
  testimonialPlaceholders: [
    {
      id: 'placeholder-1',
      projectType: 'Fire Damage Reconstruction',
      communityLabel: '[Verified City, TX — Placeholder]',
      placeholderQuote:
        'Editable testimonial placeholder: Replace this block with a verified Dallas–Fort Worth homeowner review describing communication, reconstruction quality, and project coordination.',
      reviewerLabel: '[Verified Homeowner Name — Pending Review]',
      isPlaceholder: true,
    },
    {
      id: 'placeholder-2',
      projectType: 'Water & Burst Pipe Repair',
      communityLabel: '[Verified City, TX — Placeholder]',
      placeholderQuote:
        'Editable testimonial placeholder: Reserve this slot for a verified client quote detailing interior repair craftsmanship and coordination alongside their insurance adjuster.',
      reviewerLabel: '[Verified Homeowner Name — Pending Review]',
      isPlaceholder: true,
    },
    {
      id: 'placeholder-3',
      projectType: 'Flood Damage Rebuilding',
      communityLabel: '[Verified City, TX — Placeholder]',
      placeholderQuote:
        'Editable testimonial placeholder: Add an approved customer review once project documentation and homeowner permission are confirmed.',
      reviewerLabel: '[Verified Homeowner Name — Pending Review]',
      isPlaceholder: true,
    },
  ] as TestimonialPlaceholder[],
} as const;
