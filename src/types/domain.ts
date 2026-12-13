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
  identity: VehicleIdentity;
  expertReview: ExpertReview;
  history: VehicleHistoryEvent[];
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
  artworkStatus: 'planned' | 'not_created';
  editionPolicy: 'not_defined';
  blockchainStatus: 'not_minted';
  saleStatus: 'not_for_sale';
}


export type HistoryEventKind = 'identity' | 'restoration' | 'bodywork' | 'paint' | 'design' | 'maintenance' | 'ownership' | 'exhibition';

export interface VehicleHistoryEvent {
  id: string;
  dateLabel: string;
  kind: HistoryEventKind;
  title: string;
  description: string;
  submittedBy: string;
  verificationLevel: VerificationLevel;
  evidenceIds: string[];
}

export interface VehicleIdentity {
  make: string;
  model: string;
  year: number;
  maskedReference: string;
  region: string;
  privacyNote: string;
}

export interface ExpertReview {
  status: 'not_reviewed' | 'in_review' | 'reviewed';
  reviewer?: string;
  organization?: string;
  reviewedAt?: string;
  method?: string;
}



// User-created records in the prototype are device-local drafts, never verified by default.
export type LocalRecordStatus = 'local_draft_not_verified';
export interface LocalVehiclePassportDraft {
  id: string;
  recordType: 'vehicle_passport';
  make: string;
  model: string;
  year: number;
  region: string;
  description: string;
  createdAt: string;
  status: LocalRecordStatus;
  evidenceStatus: 'not_submitted';
}
export interface LocalCollectibleDraft {
  id: string;
  recordType: 'digital_collectible';
  title: string;
  creatorAlias: string;
  linkedVehicleId: string;
  description: string;
  // Optional fields keep earlier concept-only drafts backward compatible.
  collectionName?: string;
  category?: 'heritage_vehicle' | 'automotive_detail' | 'restoration_story' | 'design_study' | 'archive_poster' | 'original_art';
  editionSize?: number;
  editionNumber?: number;
  artworkDataUrl?: string;
  artworkFileName?: string;
  rightsConfirmed?: boolean;
  rightsStatus: 'not_reviewed';
  blockchainStatus: 'not_minted';
  saleStatus: 'not_for_sale';
  createdAt: string;
  status: LocalRecordStatus;
}
export type LocalEcosystemDraft = LocalVehiclePassportDraft | LocalCollectibleDraft | LocalEvidenceDraft;

export type LocalEvidenceKind = 'invoice_reference' | 'inspection_reference' | 'photo_reference' | 'restoration_reference' | 'ownership_reference' | 'other_reference';
export interface LocalEvidenceDraft {
  id: string;
  recordType: 'evidence_reference';
  linkedVehicleId: string;
  kind: LocalEvidenceKind;
  sourceLabel: string;
  description: string;
  createdAt: string;
  status: 'local_draft_not_verified';
  verificationStatus: 'submitted_not_verified';
}
