export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-fra" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.framarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Fra" as const;
export const ONTOLOGY_DISPLAY_NAME = "France Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for France's public-sector market-entry and procurement compliance actor, covering statutory registration, EU single-market access, tax verification, and regional-culture catalog governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/fra-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatutoryRegistration": "entityId",
  "CompliancePhase": "phaseId",
  "RegionalCultureEntry": "cultureEntryId",
  "MarketEntryGovernor": "governorId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "verify-siret": {
    "objectType": "StatutoryRegistration",
    "primaryKey": "entityId"
  },
  "confirm-eu-establishment": {
    "objectType": "StatutoryRegistration",
    "primaryKey": "entityId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "register-culture-entry": {
    "objectType": "RegionalCultureEntry",
    "primaryKey": "cultureEntryId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
