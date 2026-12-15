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

export interface HomeownerStandardItem {
  id: string;
  projectType: string;
  title: string;
  statement: string;
  focusLabel: string;
  regionLabel: string;
}

export interface GalleryItem {
  id: string;
  category: 'fire' | 'water' | 'flood' | 'rebuilding';
  categoryLabel: string;
  title: string;
  scopeSummary: string;
  imageUrl?: string;
  imageAlt?: string;
}

export const SITE_CONFIG = {
  company: {
    provisionalName: 'Home Again',
    isProvisionalBrand: true,
    legalEntityPlaceholder: '',
    tagline: 'Residential Property Reconstruction & Repair',
    region: 'Dallas–Fort Worth, Texas',
    canonicalBaseUrl: '', // Set to final production origin e.g. "https://yourdomain.com" when selected
  },
  contact: {
    // Populate phoneHref/emailHref when direct business contact links are ready.
    // When populated, click-to-call (tel:) and mailto: links activate automatically.
    phoneDisplay: 'Available by appointment via online inquiry',
    phoneHref: '', // e.g. "+12145550199"
    emailDisplay: 'Inquiries accepted via estimate request form',
    emailHref: '', // e.g. "estimates@yourdomain.com"
    addressDisplay: 'Serving Dallas–Fort Worth, Texas',
    hoursDisplay: 'Standard Weekday Business Hours',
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
      notes: 'Residential fire, water, flood, and burst pipe reconstruction serving Dallas neighborhoods.',
      mapCoords: { x: 64, y: 52 },
    },
    {
      id: 'fort-worth',
      name: 'Fort Worth',
      county: 'Tarrant County',
      confirmed: false,
      regionLabel: 'West Metroplex',
      notes: 'Residential property repair and interior rebuilding across Fort Worth communities.',
      mapCoords: { x: 24, y: 56 },
    },
    {
      id: 'arlington',
      name: 'Arlington',
      county: 'Tarrant County',
      confirmed: false,
      regionLabel: 'Mid-Cities Corridor',
      notes: 'Mid-cities residential repair and reconstruction coverage between Fort Worth and Dallas.',
      mapCoords: { x: 41, y: 60 },
    },
    {
      id: 'plano',
      name: 'Plano',
      county: 'Collin County',
      confirmed: false,
      regionLabel: 'North Central Corridor',
      notes: 'Residential reconstruction and interior finish repair across Collin County neighborhoods.',
      mapCoords: { x: 68, y: 31 },
    },
    {
      id: 'frisco',
      name: 'Frisco',
      county: 'Collin & Denton Counties',
      confirmed: false,
      regionLabel: 'Northern Growth Corridor',
      notes: 'Residential structural and interior rebuild services in Frisco and surrounding areas.',
      mapCoords: { x: 60, y: 18 },
    },
    {
      id: 'irving',
      name: 'Irving',
      county: 'Dallas County',
      confirmed: false,
      regionLabel: 'Central Metroplex',
      notes: 'Residential repair and reconstruction services across central Dallas County.',
      mapCoords: { x: 52, y: 49 },
    },
    {
      id: 'mckinney',
      name: 'McKinney',
      county: 'Collin County',
      confirmed: false,
      regionLabel: 'Northeast Metroplex',
      notes: 'Residential reconstruction and repair services across northern Collin County.',
      mapCoords: { x: 75, y: 16 },
    },
    {
      id: 'garland',
      name: 'Garland',
      county: 'Dallas County',
      confirmed: false,
      regionLabel: 'Northeast Dallas County',
      notes: 'Residential repair and rebuilding services across northeast Dallas County.',
      mapCoords: { x: 77, y: 44 },
    },
    {
      id: 'grand-prairie',
      name: 'Grand Prairie',
      county: 'Dallas & Tarrant Counties',
      confirmed: false,
      regionLabel: 'Mid-Cities South',
      notes: 'Residential repair and reconstruction services following water or fire damage.',
      mapCoords: { x: 49, y: 63 },
    },
    {
      id: 'denton',
      name: 'Denton',
      county: 'Denton County',
      confirmed: false,
      regionLabel: 'North Metroplex',
      notes: 'Northern metroplex residential reconstruction and interior repair services.',
      mapCoords: { x: 41, y: 14 },
    },
  ] as ServiceAreaConfig[],
  galleryPlaceholders: [
    {
      id: 'scope-fire',
      category: 'fire',
      categoryLabel: 'Fire Damage Reconstruction',
      title: 'Open-Concept Living & Kitchen Rebuild',
      scopeSummary: 'Structural framing, thermal insulation, drywall finishing, cabinetry, and interior trim reconstruction following fire damage.',
      imageUrl: resolveAssetPath('src/assets/images/service_fire_reconstruction_1797348184481.jpg'),
      imageAlt: 'Reconstructed residential living room and kitchen with white oak cabinetry and vaulted ceiling beams',
    },
    {
      id: 'scope-water',
      category: 'water',
      categoryLabel: 'Water Damage Repair',
      title: 'Kitchen Flooring, Millwork & Cabinetry Repair',
      scopeSummary: 'Subfloor leveling, hardwood flooring replacement, wainscoting, and kitchen cabinetry rebuilding after interior water damage.',
      imageUrl: resolveAssetPath('src/assets/images/service_water_repair_1797348184011.jpg'),
      imageAlt: 'Repaired residential kitchen with white oak flooring and shaker cabinetry',
    },
    {
      id: 'scope-flood',
      category: 'flood',
      categoryLabel: 'Flood Damage Repair',
      title: 'Ground-Level Living Area & Trim Reconstruction',
      scopeSummary: 'Lower-wall drywall and insulation replacement, baseboards, interior doors, and ground-floor tile installation after flooding.',
      imageUrl: resolveAssetPath('src/assets/images/service_flood_repair_1797348184614.jpg'),
      imageAlt: 'Rebuilt ground-level residential family room and foyer with limestone tile floors',
    },
    {
      id: 'scope-rebuilding',
      category: 'rebuilding',
      categoryLabel: 'Interior Rebuilding',
      title: 'Primary Bath & Hallway Finish Carpentry',
      scopeSummary: 'Wall cavity restoration, moisture-resistant wallboard, custom vanity installation, and finish carpentry across affected rooms.',
      imageUrl: resolveAssetPath('src/assets/images/service_pipe_repair_1797348185061.jpg'),
      imageAlt: 'Reconstructed residential primary bathroom and hallway with custom navy vanity and stone shower',
    },
  ] as GalleryItem[],
  testimonialPlaceholders: [
    {
      id: 'standard-1',
      projectType: 'Fire Damage Reconstruction',
      title: 'Structured Scope Planning',
      statement:
        'From structural framing through cabinetry, drywall, and interior trim, every reconstruction phase is organized clearly so homeowners know what to expect before work begins.',
      focusLabel: 'Clear Milestone Scheduling',
      regionLabel: 'Dallas–Fort Worth Residential Projects',
    },
    {
      id: 'standard-2',
      projectType: 'Water & Burst Pipe Repair',
      title: 'Homeowner & Adjuster Alignment',
      statement:
        'We communicate directly with homeowners and assigned insurance adjusters to share room-by-room repair documentation and keep reconstruction decisions straightforward.',
      focusLabel: 'Organized Documentation',
      regionLabel: 'Transparent Scope Communication',
    },
    {
      id: 'standard-3',
      projectType: 'Flood Damage Rebuilding',
      title: 'Detailed Finish Execution',
      statement:
        'Repairs are completed with care for subfloor integrity, wall textures, millwork, and interior finishes—concluding with a room-by-room final walkthrough.',
      focusLabel: 'Lasting Craftsmanship',
      regionLabel: 'Room-by-Room Final Walkthrough',
    },
  ] as HomeownerStandardItem[],
} as const;
