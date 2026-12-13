import type { DigitalCollection, VehiclePassport } from '../types/domain';

export const demoVehicle: VehiclePassport = {
  id: 'demo-001',
  title: '1967 Heritage Coupe',
  year: 1967,
  recordLabel: 'MAVRION VEHICLE PASSPORT · DEMO 001',
  description: 'A sample classic-vehicle profile created to demonstrate the MAVRION CLASSIC passport experience.',
  verificationLevel: 'owner_supplied',
  identity: {
    make: 'Illustrative marque',
    model: 'Heritage Coupe',
    year: 1967,
    maskedReference: 'IDENTIFIER NOT PROVIDED',
    region: 'Not specified',
    privacyNote: 'No full VIN, chassis number, owner identity or private document is displayed in this demo.',
  },
  expertReview: { status: 'not_reviewed' },
  history: [
    {
      id: 'history-profile-created',
      dateLabel: 'Demo record',
      kind: 'identity',
      title: 'Sample profile created',
      description: 'A demonstration entry showing how a vehicle identity record may be presented. It is not a verified historical event.',
      submittedBy: 'MAVRION demo data',
      verificationLevel: 'owner_supplied',
      evidenceIds: ['evidence-description'],
    },
    {
      id: 'history-restoration-placeholder',
      dateLabel: 'No date supplied',
      kind: 'restoration',
      title: 'Restoration history',
      description: 'No restoration documents or workshop records have been supplied for this example.',
      submittedBy: 'Not supplied',
      verificationLevel: 'owner_supplied',
      evidenceIds: [],
    },
  ],
  claims: [
    {
      id: 'claim-year',
      label: 'Model year',
      value: '1967',
      source: 'Demonstration profile',
      verificationLevel: 'owner_supplied',
      evidenceIds: ['evidence-description'],
    },
  ],
  evidence: [
    {
      id: 'evidence-description',
      title: 'Owner-provided vehicle description',
      submittedBy: 'Demo profile owner',
      submittedAt: '2026-12-13',
      status: 'submitted',
      note: 'Illustrative sample only. No real document has been submitted or independently reviewed.',
    },
  ],
  isDemo: true,
};

export const demoCollections: DigitalCollection[] = [
  {
    id: 'mavrion-originals-001',
    kind: 'mavrion_originals',
    title: 'Designed to become heritage.',
    descriptionKey: 'originalText',
    artworkMark: 'MC',
    editionLabel: 'CONCEPT 01',
    creator: 'MAVRION NETWORK Creative Studio (planned)',
    rightsStatus: 'original_work_planned',
    availability: 'concept_only',
  },
  {
    id: 'creator-market-001',
    kind: 'creator_market',
    title: 'Independent vision. Shared passion.',
    descriptionKey: 'creatorsText',
    artworkMark: '✳',
    editionLabel: 'CONCEPT 02',
    creator: 'Independent creator (not onboarded)',
    rightsStatus: 'license_required',
    availability: 'concept_only',
  },
];
