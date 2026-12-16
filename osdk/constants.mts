export const REPO_FULL_NAME = "cloud-itonami/app-itonami-newscaster" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-newscaster-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonaminewscaster" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNewscaster" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Newscaster Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an AI news broadcast pipeline that ingests source articles, generates anchor scripts, renders broadcast videos, and routes publications through editorial sign-off." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiNewscasterToRepositoryAnchor",
    "fromObject": "SourceArticle",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiNewscasterToCanonicalParent",
    "fromObject": "SourceArticle",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-newscaster-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SourceArticle": "entityId",
  "ChannelRundown": "entityId",
  "AnchorScript": "entityId",
  "RenderedVideo": "entityId",
  "EditorialSignoff": "entityId",
  "BroadcastChannel": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-source-article": {
    "objectType": "SourceArticle",
    "primaryKey": "entityId"
  },
  "generate-channel-rundown": {
    "objectType": "ChannelRundown",
    "primaryKey": "entityId"
  },
  "render-anchor-video": {
    "objectType": "RenderedVideo",
    "primaryKey": "entityId"
  },
  "submit-editorial-signoff": {
    "objectType": "EditorialSignoff",
    "primaryKey": "entityId"
  },
  "publish-rendered-video": {
    "objectType": "RenderedVideo",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
