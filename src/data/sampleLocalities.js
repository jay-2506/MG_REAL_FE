/**
 * LOCALITY CATALOGUE — GANDHINAGAR & AHMEDABAD
 * Used across search filters, admin property creation, and Prime Localities showcase.
 */
export const AHMEDABAD_LOCALITIES = [
  {
    id: 'loc-gandhinagar',
    name: 'Gandhinagar',
    zone: 'Capital Region',
    summary: 'Planned green sectors, institutional corridors, and The Landmark commercial hub.',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=92',
    isSampleData: true,
  },
  {
    id: 'loc-sg-highway',
    name: 'SG Highway',
    zone: 'West Corridor',
    summary: 'Prime commercial towers, flagship showrooms, and high-rise residential enclaves.',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=92',
    isSampleData: true,
  },
  {
    id: 'loc-prahlad-nagar',
    name: 'Prahlad Nagar',
    zone: 'West Ahmedabad',
    summary: 'Established corporate offices, gated apartments, and walkable urban conveniences.',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=92',
    isSampleData: true,
  },
  {
    id: 'loc-satellite',
    name: 'Satellite',
    zone: 'Central-West',
    summary: 'Mature tree-lined residential neighbourhoods with enduring family demand.',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=92',
    isSampleData: true,
  },
  {
    id: 'loc-bodakdev',
    name: 'Bodakdev',
    zone: 'West Ahmedabad',
    summary: 'Bespoke luxury residences, low-density bungalows, and upscale retail avenues.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=92',
    isSampleData: true,
  },
  {
    id: 'loc-thaltej',
    name: 'Thaltej',
    zone: 'North-West',
    summary: 'Expansive villas, contemporary penthouses, and serene residential streets.',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=92',
    isSampleData: true,
  },
  {
    id: 'loc-bopal',
    name: 'Bopal & South Bopal',
    zone: 'Western Suburbs',
    summary: 'Planned townships, family-oriented residences, and growing community infrastructure.',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=92',
    isSampleData: true,
  },
  {
    id: 'loc-shela',
    name: 'Shela',
    zone: 'South-West',
    summary: 'Emerging luxury residential developments with open green layouts and club living.',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=92',
    isSampleData: true,
  },
  {
    id: 'loc-vastrapur',
    name: 'Vastrapur',
    zone: 'Central-West',
    summary: 'Academic, cultural, and lakeside residential address near IIM Ahmedabad.',
    image:
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=92',
    isSampleData: true,
  },
  {
    id: 'loc-gift-city',
    name: 'GIFT City (Gandhinagar)',
    zone: 'IFSC Corridor',
    summary: 'International financial district offering Grade-A commercial floors and residences.',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=92',
    isSampleData: true,
  },
];

/**
 * Matches a property's stored locality against a selected locality filter,
 * supporting compound display labels (e.g. "Bopal & South Bopal", "GIFT City (Gandhinagar)").
 */
export function matchesLocality(propertyLocality = '', selectedLocality = '') {
  const prop = String(propertyLocality).trim().toLowerCase();
  const sel = String(selectedLocality).trim().toLowerCase();
  if (!sel) return true;
  if (!prop) return false;
  if (prop === sel) return true;

  const stripParens = (val) => val.replace(/\([^)]*\)/g, '').trim();
  const propBase = stripParens(prop);
  const selBase = stripParens(sel);
  if (propBase === selBase) return true;

  const selParts = selBase
    .split('&')
    .map((s) => s.trim())
    .filter(Boolean);
  const propParts = propBase
    .split('&')
    .map((s) => s.trim())
    .filter(Boolean);

  return selParts.some((sp) => propParts.some((pp) => pp.includes(sp) || sp.includes(pp)));
}
