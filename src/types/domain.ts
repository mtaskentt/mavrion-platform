export type VerificationLevel = 'owner_supplied' | 'document_checked' | 'expert_attested';

export interface VehiclePassport {
  id: string;
  title: string;
  year: number;
  recordLabel: string;
  description: string;
  verificationLevel: VerificationLevel;
  isDemo: true;
}

export type CollectionKind = 'mavrion_originals' | 'creator_market';

export interface DigitalCollection {
  id: string;
  kind: CollectionKind;
  title: string;
  descriptionKey: 'originalText' | 'creatorsText';
  artworkMark: string;
  editionLabel: string;
}
