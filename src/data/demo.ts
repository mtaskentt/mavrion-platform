import type { DigitalCollection, VehiclePassport } from '../types/domain';

export const demoVehicle: VehiclePassport = {
  id: 'demo-001',
  title: '1967 Heritage Coupe',
  year: 1967,
  recordLabel: 'MAVRION VEHICLE PASSPORT · DEMO 001',
  description: 'A sample classic-vehicle profile created to demonstrate the MAVRION CLASSIC passport experience.',
  verificationLevel: 'owner_supplied',
  isDemo: true,
};

export const demoCollections: DigitalCollection[] = [
  {
    id: 'mavrion-originals-001',
    kind: 'mavrion_originals',
    title: 'Designed to become heritage.',
    descriptionKey: 'originalText',
    artworkMark: 'MC',
    editionLabel: '01',
  },
  {
    id: 'creator-market-001',
    kind: 'creator_market',
    title: 'Independent vision. Shared passion.',
    descriptionKey: 'creatorsText',
    artworkMark: '✳',
    editionLabel: '02',
  },
];
