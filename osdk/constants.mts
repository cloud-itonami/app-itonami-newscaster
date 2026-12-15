export const REPO_FULL_NAME = "cloud-itonami/app-itonami-newscaster" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-newscaster-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonaminewscaster" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNewscaster" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Newscaster Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an AI news broadcast actor that ingests articles and social posts, generates rundowns and anchor scripts, renders YouTube-ready video, and routes every publication through a human editori" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
