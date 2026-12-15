export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9329" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-932-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.recreationvenuesafety" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9329" as const;
export const ONTOLOGY_DISPLAY_NAME = "Recreation Venue Safety Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9329 recreation-venue-safety operations covering booking intake, regulatory assessment, emergency-egress screening, and operation-resumption after hold." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/recreation-venue-safety-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BookingIntake": "entityId",
  "RegulatoryAssessment": "entityId",
  "EmergencyEgressScreening": "entityId",
  "OperationHold": "entityId",
  "OperationResumption": "entityId",
  "VenueProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-venue-profile": {
    "objectType": "VenueProfile",
    "primaryKey": "entityId"
  },
  "submit-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "issue-operation-hold": {
    "objectType": "OperationHold",
    "primaryKey": "entityId"
  },
  "finalize-operation-resumption": {
    "objectType": "OperationResumption",
    "primaryKey": "entityId"
  },
  "record-egress-screening": {
    "objectType": "EmergencyEgressScreening",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
