import { SITE_CONFIG } from '../config/siteConfig';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: string;
  path: string;
  shortTitle: string;
  title: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  seoTitle: string;
  seoDescription: string;
  cardSummary: string;
  heroSubtitle: string;
  image: string;
  imageAlt: string;
  nonEmergencyNotice: string;
  overviewParagraphs: string[];
  repairCapabilities: {
    title: string;
    description: string;
  }[];
  processSteps: {
    stepNumber: string;
    title: string;
    description: string;
  }[];
  insuranceCoordination: string;
  faqs: ServiceFaq[];
  relatedServiceSlugs: string[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: 'fire-damage-reconstruction',
    path: '/services/fire-damage-reconstruction',
    shortTitle: 'Fire Damage Reconstruction',
    title: 'Fire Damage Reconstruction & Home Rebuilding',
    primaryKeyword: 'Fire Damage Reconstruction Dallas–Fort Worth',
    relatedKeywords: [
      'Fire damage repair Dallas',
      'Home rebuilding after fire',
      'Residential fire reconstruction',
      'Fire-damaged home repairs',
      'Fire damage contractors Fort Worth',
    ],
    seoTitle: 'Fire Damage Reconstruction Dallas–Fort Worth | Home Again',
    seoDescription:
      'Residential fire damage reconstruction and home rebuilding across Dallas–Fort Worth. Working with homeowners and insurance adjusters after fire damage.',
    cardSummary:
      'Professional residential reconstruction and rebuilding after fire damage, helping homeowners restore damaged living spaces.',
    heroSubtitle:
      'Structured residential rebuilding and interior reconstruction across Dallas–Fort Worth after fire events have been cleared for construction.',
    image: SITE_CONFIG.images.fire,
    imageAlt:
      'Newly reconstructed residential living room and kitchen with white oak cabinetry and vaulted ceiling beams',
    nonEmergencyNotice:
      'Scope Note: Home Again focuses exclusively on residential reconstruction and repair after a fire event is extinguished and cleared for rebuilding. We do not provide emergency fire response, active firefighting support, or emergency fire mitigation.',
    overviewParagraphs: [
      'Recovering from a residential fire requires steady planning, clear scope documentation, and experienced construction trades. Once fire departments and initial site stabilization are complete, homeowners need a dedicated reconstruction contractor to rebuild damaged structures and interior living spaces.',
      'Across Dallas–Fort Worth, we handle residential fire damage repairs ranging from single-room rebuilds to comprehensive multi-room structural reconstruction. Every project begins with a detailed walkthrough so homeowners understand what must be replaced, what can be repaired, and how the rebuilding schedule will unfold.',
    ],
    repairCapabilities: [
      {
        title: 'Structural Framing & Roof Carpentry',
        description:
          'Rebuilding compromised wall studs, ceiling joists, roof rafters, decking, and interior load-bearing framing according to residential building standards.',
      },
      {
        title: 'Drywall, Insulation & Interior Surfaces',
        description:
          'Installing new thermal insulation, sheetrock, texture matching, priming, and interior paint across affected rooms and adjoining hallways.',
      },
      {
        title: 'Kitchens, Cabinetry & Millwork',
        description:
          'Replacing damaged cabinetry, countertops, baseboards, door casings, interior doors, and custom architectural trim.',
      },
      {
        title: 'Flooring & Finish Carpentry',
        description:
          'Installing hardwood, tile, carpet, and subfloor assemblies to return living spaces to clean, cohesive residential condition.',
      },
    ],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Initial Consultation',
        description:
          'Review the property condition, discuss homeowner priorities, and establish communication expectations for the rebuild.',
      },
      {
        stepNumber: '02',
        title: 'Project Assessment & Scope',
        description:
          'Document affected structural and finish areas so homeowners and insurance adjusters share a clear, itemized reconstruction scope.',
      },
      {
        stepNumber: '03',
        title: 'Residential Rebuilding',
        description:
          'Execute framing, mechanical coordination, drywall, cabinetry, flooring, and finish painting in planned construction phases.',
      },
      {
        stepNumber: '04',
        title: 'Final Walkthrough',
        description:
          'Inspect every repaired surface and room together with the homeowner prior to project completion.',
      },
    ],
    insuranceCoordination:
      'Fire reconstruction claims often involve detailed line-item estimates and scope updates as hidden structural conditions are uncovered. We coordinate directly with homeowners and insurance adjusters to share clear documentation of necessary repairs—while serving strictly as your residential construction contractor, not a public adjuster or legal advisor.',
    faqs: [
      {
        question: 'When should we contact Home Again after a house fire?',
        answer:
          'You can reach out once the property is safe to access and you are ready to plan the repair and reconstruction phase. Because we do not provide emergency response or emergency fire mitigation, we step in to plan and execute the structural and interior rebuild.',
      },
      {
        question: 'Do you handle both structural rebuilding and interior finishes?',
        answer:
          'Yes. Our residential reconstruction work covers framing, subfloors, drywall, trim, cabinetry, flooring, painting, and coordinated trade work needed to rebuild damaged rooms.',
      },
      {
        question: 'How do you work with our homeowners insurance adjuster?',
        answer:
          'We provide organized repair scopes, walkthrough observations, and construction progress updates so both you and your adjuster understand the materials and labor required to rebuild.',
      },
      {
        question: 'Which parts of Dallas–Fort Worth do you cover for fire reconstruction?',
        answer:
          'We focus on residential projects across the Dallas–Fort Worth metropolitan area, including proposed coverage in Dallas, Fort Worth, Arlington, Plano, Frisco, Irving, McKinney, Garland, Grand Prairie, and Denton, subject to project confirmation.',
      },
    ],
    relatedServiceSlugs: [
      'water-damage-repair',
      'flood-damage-repair',
      'burst-pipe-damage-repair',
    ],
  },
  {
    slug: 'water-damage-repair',
    path: '/services/water-damage-repair',
    shortTitle: 'Water Damage Repair',
    title: 'Residential Water Damage Repair & Reconstruction',
    primaryKeyword: 'Water Damage Repair Dallas–Fort Worth',
    relatedKeywords: [
      'Water damage repairs Dallas',
      'Residential water damage reconstruction',
      'Home repairs after water damage',
      'Water-damaged home rebuilding',
      'Water damage repair contractors Fort Worth',
    ],
    seoTitle: 'Water Damage Repair Dallas–Fort Worth | Home Again',
    seoDescription:
      'Residential water damage repairs and interior reconstruction across Dallas–Fort Worth after leaks, roof intrusion, or plumbing incidents.',
    cardSummary:
      'Residential repair and reconstruction following water-related property damage.',
    heroSubtitle:
      'Replacing damaged drywall, flooring, subfloors, and cabinetry across Dallas–Fort Worth once moisture issues have been resolved.',
    image: SITE_CONFIG.images.water,
    imageAlt:
      'Freshly repaired residential kitchen and breakfast nook with white oak hardwood flooring and shaker cabinetry',
    nonEmergencyNotice:
      'Scope Note: Home Again provides residential construction repair and rebuilding after water damage. We do NOT provide 24/7 emergency dispatch, emergency water extraction, water removal, or emergency structural drying/dehumidification services.',
    overviewParagraphs: [
      'Even after a leak stops and affected areas are dried, water-damaged homes often require thoughtful carpentry and finish reconstruction. Swollen subfloors, warped hardwood, stained ceilings, and delaminated cabinetry cannot simply be painted over—they need proper replacement.',
      'As a Dallas–Fort Worth residential water damage repair contractor, we rebuild interiors cleanly and methodically so repaired rooms match the rest of your home seamlessly.',
    ],
    repairCapabilities: [
      {
        title: 'Drywall, Ceilings & Texture Matching',
        description:
          'Replacing water-stained or sagging sheetrock on walls and ceilings with careful tape, float, texture matching, and paint.',
      },
      {
        title: 'Subfloor & Hardwood Replacement',
        description:
          'Removing buckled flooring and compromised subfloor panels, leveling the substrate, and installing new wood, tile, or carpet.',
      },
      {
        title: 'Cabinetry & Trim Rebuilding',
        description:
          'Reconstructing kitchen islands, bathroom vanities, baseboards, and door trim affected by standing or wicking moisture.',
      },
      {
        title: 'Interior Wall Framing & Insulation',
        description:
          'Replacing damp-damaged insulation and compromised framing members before closing walls with new finishes.',
      },
    ],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Initial Consultation',
        description:
          'Discuss the source of the water incident, confirm the property is ready for construction repairs, and review your goals.',
      },
      {
        stepNumber: '02',
        title: 'Project Assessment',
        description:
          'Inspect affected flooring, walls, ceilings, and millwork to document a thorough residential repair scope.',
      },
      {
        stepNumber: '03',
        title: 'Repair & Reconstruction',
        description:
          'Rebuild damaged assemblies from subfloor and framing through drywall, cabinetry, flooring, and finish paint.',
      },
      {
        stepNumber: '04',
        title: 'Final Walkthrough',
        description:
          'Walk through every repaired room with the homeowner to confirm alignment, finish quality, and completion.',
      },
    ],
    insuranceCoordination:
      'Homeowners frequently work with an insurance claim when repairing interior water damage. We communicate clearly with both the homeowner and the assigned insurance adjuster regarding material allowances, contiguous flooring or paint considerations, and documented repair scope.',
    faqs: [
      {
        question: 'Do you perform emergency water extraction or drying?',
        answer:
          'No. Home Again is a residential repair and reconstruction contractor, not an emergency mitigation or water extraction company. We begin our work after the source is stopped and the structure is ready for repairs.',
      },
      {
        question: 'Can you match existing flooring and wall textures in older DFW homes?',
        answer:
          'We carefully evaluate existing wood species, tile profiles, trim moldings, and wall textures during project assessment to recommend either an accurate match or a clean transition plan.',
      },
      {
        question: 'What rooms do you typically repair after water damage?',
        answer:
          'Most residential water repair projects involve kitchens, bathrooms, laundry rooms, ground-level living spaces, and ceilings below second-story plumbing fixtures.',
      },
    ],
    relatedServiceSlugs: [
      'burst-pipe-damage-repair',
      'flood-damage-repair',
      'fire-damage-reconstruction',
    ],
  },
  {
    slug: 'flood-damage-repair',
    path: '/services/flood-damage-repair',
    shortTitle: 'Flood Damage Repair',
    title: 'Flood Damage Repair & Residential Rebuilding',
    primaryKeyword: 'Flood Damage Repair Dallas–Fort Worth',
    relatedKeywords: [
      'Flood damage home repairs',
      'Residential flood reconstruction',
      'Home rebuilding after flooding',
      'Flood-damaged property repairs',
    ],
    seoTitle: 'Flood Damage Repair Dallas–Fort Worth | Home Again',
    seoDescription:
      'Helping Dallas–Fort Worth homeowners repair and rebuild residential properties after flooding, including drywall, flooring, and interior trim.',
    cardSummary:
      'Helping homeowners repair and rebuild residential properties affected by flooding.',
    heroSubtitle:
      'Ground-floor residential repair and rebuilding across Dallas–Fort Worth following storm flooding or severe interior water intrusion.',
    image: SITE_CONFIG.images.flood,
    imageAlt:
      'Rebuilt ground-level residential family room and foyer with limestone floor tiles, built-in shelving, and crisp white walls',
    nonEmergencyNotice:
      'Scope Note: Home Again handles post-event residential flood repairs and reconstruction. We do NOT provide emergency flood response, emergency water pumping, cleanup, or emergency mitigation services.',
    overviewParagraphs: [
      'Severe North Texas storms and neighborhood drainage overflows can leave ground-floor rooms stripped down to bare studs and concrete slabs. Once floodwater recedes and initial cleanup and drying are complete, rebuilding requires coordinated residential trades.',
      'We help Dallas–Fort Worth homeowners put their lower levels back together with durable materials, clean architectural finishes, and clear project communication from assessment through final walkthrough.',
    ],
    repairCapabilities: [
      {
        title: 'Lower-Wall Drywall & Insulation Replacement',
        description:
          'Installing fresh wall insulation, drywall panels, seamless taping and floating, and durable interior paint.',
      },
      {
        title: 'Baseboards, Doors & Interior Trim',
        description:
          'Replacing swollen solid-core or hollow-core doors, jambs, casings, baseboards, and built-in millwork.',
      },
      {
        title: 'Ground-Level Flooring Assemblies',
        description:
          'Preparing concrete slabs or subfloors and installing tile, engineered hardwood, vinyl plank, or carpet.',
      },
      {
        title: 'Kitchen, Bath & Utility Room Rebuilds',
        description:
          'Replacing lower cabinets, vanities, toe-kicks, and countertop supports impacted by interior floodwater.',
      },
    ],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Initial Consultation',
        description:
          'Meet to understand the rooms affected by flooding and discuss your timeline for residential rebuilding.',
      },
      {
        stepNumber: '02',
        title: 'Project Assessment',
        description:
          'Document damaged lower-level wall heights, cabinetry, doors, and flooring to define the full repair scope.',
      },
      {
        stepNumber: '03',
        title: 'Repair & Reconstruction',
        description:
          'Carry out framing adjustments, insulation, drywall, millwork, cabinetry, and flooring installation.',
      },
      {
        stepNumber: '04',
        title: 'Final Walkthrough',
        description:
          'Review completed rooms, door alignments, trim details, and finishes directly with the homeowner.',
      },
    ],
    insuranceCoordination:
      'Flood-related repairs often involve detailed documentation across multiple rooms and material categories. We coordinate openly with homeowners and adjusters so repair scopes are clearly organized and easy to review.',
    faqs: [
      {
        question: 'Do you pump out floodwater or perform emergency flood cleanup?',
        answer:
          'No. We do not offer emergency flood response, water removal, or cleanup services. Our role begins when the property is dried and ready for residential construction and interior rebuilding.',
      },
      {
        question: 'Can flood-damaged lower walls and cabinetry be rebuilt cleanly?',
        answer:
          'Yes. We replace affected drywall sections, insulation, baseboards, interior doors, and lower cabinetry so repaired rooms look cohesive rather than patched.',
      },
      {
        question: 'What flooring options work well after residential flood repairs?',
        answer:
          'Many Dallas–Fort Worth homeowners choose large-format porcelain or stone-look tile, engineered wood, or waterproof luxury plank depending on the room and architectural style.',
      },
    ],
    relatedServiceSlugs: [
      'water-damage-repair',
      'burst-pipe-damage-repair',
      'fire-damage-reconstruction',
    ],
  },
  {
    slug: 'burst-pipe-damage-repair',
    path: '/services/burst-pipe-damage-repair',
    shortTitle: 'Burst Pipe Damage Repair',
    title: 'Burst Pipe Damage Repair & Interior Reconstruction',
    primaryKeyword: 'Burst Pipe Damage Repair Dallas–Fort Worth',
    relatedKeywords: [
      'Home repairs after burst pipe',
      'Pipe burst damage reconstruction',
      'Water damage repairs from burst pipes',
      'Residential pipe damage repair',
    ],
    seoTitle: 'Burst Pipe Damage Repair Dallas–Fort Worth | Home Again',
    seoDescription:
      'Residential repair and interior reconstruction across Dallas–Fort Worth after burst pipes, frozen supply lines, and plumbing water damage.',
    cardSummary:
      'Repairing and rebuilding areas of homes affected by burst pipes and resulting water damage.',
    heroSubtitle:
      'Restoring ceilings, walls, bathrooms, and flooring across Dallas–Fort Worth once plumbing repairs are complete.',
    image: SITE_CONFIG.images.pipe,
    imageAlt:
      'Newly reconstructed residential primary bathroom and adjoining hallway with custom navy vanity and stone shower',
    nonEmergencyNotice:
      'Scope Note: Home Again specializes in rebuilding and repairing the structural and interior areas of your home after a pipe bursts. We do NOT provide emergency plumbing repair, leak shutoff, or emergency water extraction.',
    overviewParagraphs: [
      'North Texas winter freezes and aging supply lines frequently cause burst pipes in attics, exterior walls, and under sinks—leaving collapsed ceilings, open drywall cavities, and ruined flooring behind after the plumber leaves.',
      'Our team steps in after the plumbing line has been repaired and the area is dry, rebuilding framing, ceilings, bathrooms, hallways, and finishes so your home feels whole again.',
    ],
    repairCapabilities: [
      {
        title: 'Ceiling & Wall Cavity Rebuilding',
        description:
          'Closing up access openings in ceilings and interior walls with proper insulation, drywall, texture blending, and painting.',
      },
      {
        title: 'Bathroom & Vanity Reconstruction',
        description:
          'Replacing damaged tile showers, tub surrounds, bathroom vanities, mirrors, and moisture-resistant wallboard.',
      },
      {
        title: 'Hallway, Closet & Bedroom Finishes',
        description:
          'Repairing baseboards, built-in closet shelving, hollow or solid doors, and damaged carpet or hardwood.',
      },
      {
        title: 'Multi-Floor Repair Coordination',
        description:
          'Addressing overhead pipe bursts that affect both upper-level fixtures and lower-level living room or kitchen ceilings.',
      },
    ],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Initial Consultation',
        description:
          'Review where the pipe burst occurred and confirm plumbing repairs and drying are finished.',
      },
      {
        stepNumber: '02',
        title: 'Project Assessment',
        description:
          'Evaluate affected ceilings, wall framing, cabinetry, tile, and flooring to outline a clear rebuild plan.',
      },
      {
        stepNumber: '03',
        title: 'Repair & Reconstruction',
        description:
          'Rebuild interior walls, ceilings, tile assemblies, trim, and flooring to restore affected rooms.',
      },
      {
        stepNumber: '04',
        title: 'Final Walkthrough',
        description:
          'Inspect repaired ceilings, painted surfaces, fixtures, and flooring together with the homeowner.',
      },
    ],
    insuranceCoordination:
      'Because burst pipe damage often spans ceilings, insulation, and contiguous flooring across hallways or rooms, we work alongside homeowners and insurance adjusters to clarify the full construction repair scope.',
    faqs: [
      {
        question: 'Do I need a plumber to fix the broken pipe before contacting you?',
        answer:
          'Yes. Home Again does not provide emergency plumbing services. Once a licensed plumber has repaired the supply or drain line and the area is dry, we handle all structural and interior home repairs.',
      },
      {
        question: 'Can you repair large ceiling openings caused by an attic pipe burst?',
        answer:
          'Yes. We regularly repair ceiling joists, replace wet attic insulation above the affected area, hang new drywall, match ceiling texture, and repaint seamlessly.',
      },
      {
        question: 'Do you rebuild tile showers or vanities damaged behind a wall?',
        answer:
          'Yes. When access to a leaking or burst pipe requires opening a tiled shower wall or removing a vanity, we rebuild the tile assembly, waterproofing backer board, and vanity installation.',
      },
    ],
    relatedServiceSlugs: [
      'water-damage-repair',
      'flood-damage-repair',
      'fire-damage-reconstruction',
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}
