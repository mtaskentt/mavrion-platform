export type VerificationLevel = 'owner_supplied' | 'document_checked' | 'expert_attested';
export type EvidenceStatus = 'submitted' | 'under_review' | 'accepted' | 'rejected';

export interface PassportClaim {
  id: string;
  label: string;
  value: string;
  source: string;
  verificationLevel: VerificationLevel;
  evidenceIds: string[];
}

export interface EvidenceItem {
  id: string;
  title: string;
  submittedBy: string;
  submittedAt: string;
  status: EvidenceStatus;
  reviewer?: string;
  note: string;
}

export interface VehiclePassport {
  id: string;
  title: string;
  year: number;
  recordLabel: string;
  description: string;
  verificationLevel: VerificationLevel;
  claims: PassportClaim[];
  evidence: EvidenceItem[];
  isDemo: true;
}

export type CollectionKind = 'mavrion_originals' | 'creator_market';
export type CollectionRightsStatus = 'original_work_planned' | 'license_required';

export interface DigitalCollection {
  id: string;
  kind: CollectionKind;
  title: string;
  descriptionKey: 'originalText' | 'creatorsText';
  artworkMark: string;
  editionLabel: string;
  creator: string;
  rightsStatus: CollectionRightsStatus;
  availability: 'concept_only';
}
