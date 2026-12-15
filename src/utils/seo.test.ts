import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCanonicalUrl, buildStructuredDataGraph } from './seo';

test('buildCanonicalUrl handles relative, origin-qualified, and GitHub Pages subpath URLs', () => {
  assert.equal(buildCanonicalUrl('/about', 'https://example.com/'), 'https://example.com/about');
  assert.equal(buildCanonicalUrl('contact', 'https://example.com'), 'https://example.com/contact');
  assert.equal(buildCanonicalUrl('/service-areas', ''), '/service-areas');
  assert.equal(
    buildCanonicalUrl('/about', 'https://whitecodes89.github.io', '/DallasFR/'),
    'https://whitecodes89.github.io/DallasFR/about'
  );
  assert.equal(
    buildCanonicalUrl('/', 'https://whitecodes89.github.io', '/DallasFR/'),
    'https://whitecodes89.github.io/DallasFR/'
  );
});

test('buildStructuredDataGraph omits unconfirmed contact info and fake ratings', () => {
  const graph = buildStructuredDataGraph({
    title: 'Fire Damage Reconstruction Dallas–Fort Worth | Home Again',
    description: 'Residential rebuilding after fire damage.',
    path: '/services/fire-damage-reconstruction',
    origin: 'https://example.com',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Fire Damage Reconstruction', path: '/services/fire-damage-reconstruction' },
    ],
    serviceSchema: {
      name: 'Fire Damage Reconstruction',
      description: 'Residential reconstruction after fire damage.',
      serviceType: 'Fire Damage Reconstruction',
    },
  });

  const serialized = JSON.stringify(graph);
  assert.equal(serialized.includes('aggregateRating'), false);
  assert.equal(serialized.includes('555-'), false);

  const orgNode = graph['@graph'][0] as Record<string, unknown>;
  assert.equal(orgNode['@type'], 'GeneralContractor');
  assert.equal('telephone' in orgNode, false);
  assert.equal('streetAddress' in orgNode, false);
  assert.equal(graph['@graph'].length, 3);
});
