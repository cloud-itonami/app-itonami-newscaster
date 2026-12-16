import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSourceArticle = defineObject({
  apiName: "SourceArticle",
  displayName: "Source Article",
  pluralDisplayName: "Source Articles",
  description: "A provenance-tracked news article ingested from A-layer feeds or social posts via app-aozora.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    headline: str(),
    provenanceUrl: str(),
    rightsPolicy: str(),
    relevanceScore: dbl(),
    ingestedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChannelRundown = defineObject({
  apiName: "ChannelRundown",
  displayName: "Channel Rundown",
  pluralDisplayName: "Channel Rundowns",
  description: "A daily broadcast schedule (編成表) listing ordered segments for a broadcast channel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    broadcastDate: ts(),
    segmentCount: int(),
    status: str(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnchorScript = defineObject({
  apiName: "AnchorScript",
  displayName: "Anchor Script",
  pluralDisplayName: "Anchor Scripts",
  description: "An LLM-generated anchor reading script tied to a specific rundown segment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scriptText: str(),
    llmModelId: str(),
    wordCount: int(),
    generatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderedVideo = defineObject({
  apiName: "RenderedVideo",
  displayName: "Rendered Video",
  pluralDisplayName: "Rendered Videos",
  description: "A YouTube-ready video artifact produced by TTS and rendering pipelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    youtubeVideoId: str(),
    renderDurationSeconds: dbl(),
    ttsEngine: str(),
    renderedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditorialSignoff = defineObject({
  apiName: "EditorialSignoff",
  displayName: "Editorial Sign-off",
  pluralDisplayName: "Editorial Sign-offs",
  description: "A human editorial approval record (放送考査) gating publication of rendered content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approverId: str(),
    decision: str(),
    reviewNotes: str(),
    signedOffAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBroadcastChannel = defineObject({
  apiName: "BroadcastChannel",
  displayName: "Broadcast Channel",
  pluralDisplayName: "Broadcast Channels",
  description: "A logical broadcast channel definition with editorial governance configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    channelName: str(),
    governorMode: str(),
    active: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkChannelRundownForChannel = defineLink({
  apiName: "channelRundownForChannel",
  one: {
    object: objChannelRundown,
    metadata: {
      apiName: "channel",
      displayName: "channel",
      pluralDisplayName: "channel",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBroadcastChannel,
    metadata: {
      apiName: "rundowns",
      displayName: "rundowns",
      pluralDisplayName: "rundowns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnchorScriptForRundown = defineLink({
  apiName: "anchorScriptForRundown",
  one: {
    object: objAnchorScript,
    metadata: {
      apiName: "rundown",
      displayName: "rundown",
      pluralDisplayName: "rundown",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChannelRundown,
    metadata: {
      apiName: "scripts",
      displayName: "scripts",
      pluralDisplayName: "scripts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRenderedVideoFromScript = defineLink({
  apiName: "renderedVideoFromScript",
  one: {
    object: objRenderedVideo,
    metadata: {
      apiName: "sourceScript",
      displayName: "sourceScript",
      pluralDisplayName: "sourceScript",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnchorScript,
    metadata: {
      apiName: "renderedVideos",
      displayName: "renderedVideos",
      pluralDisplayName: "renderedVideos",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEditorialSignoffForVideo = defineLink({
  apiName: "editorialSignoffForVideo",
  one: {
    object: objEditorialSignoff,
    metadata: {
      apiName: "video",
      displayName: "video",
      pluralDisplayName: "video",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderedVideo,
    metadata: {
      apiName: "signoffs",
      displayName: "signoffs",
      pluralDisplayName: "signoffs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceArticleInRundown = defineLink({
  apiName: "sourceArticleInRundown",
  one: {
    object: objSourceArticle,
    metadata: {
      apiName: "rundown",
      displayName: "rundown",
      pluralDisplayName: "rundown",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChannelRundown,
    metadata: {
      apiName: "sourceArticles",
      displayName: "sourceArticles",
      pluralDisplayName: "sourceArticles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiNewscasterToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiNewscasterGovernedRecords",
      displayName: "itonamiNewscasterGovernedRecords",
      pluralDisplayName: "itonamiNewscasterGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceArticle,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiNewscasterToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiNewscasterDomainItems",
      displayName: "itonamiNewscasterDomainItems",
      pluralDisplayName: "itonamiNewscasterDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceArticle,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestSourceArticle = defineCreateObjectAction({
  objectType: objSourceArticle,
  apiName: "ingest-source-article",
  displayName: "Ingest Source Article",
  description: "Ingest a new article from A-layer feeds or app-aozora social posts, computing provenance digest and rights policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    headline: reqStr(),
    provenanceUrl: reqStr(),
    rightsPolicy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateChannelRundown = defineCreateObjectAction({
  objectType: objChannelRundown,
  apiName: "generate-channel-rundown",
  displayName: "Generate Channel Rundown",
  description: "Auto-generate a daily broadcast schedule by selecting and ordering source articles into segments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    broadcastDate: reqTs(),
    segmentCount: reqInt(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderAnchorVideo = defineCreateObjectAction({
  objectType: objRenderedVideo,
  apiName: "render-anchor-video",
  displayName: "Render Anchor Video",
  description: "Invoke TTS and rendering pipeline to produce a YouTube-ready video from an anchor script.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    youtubeVideoId: reqStr(),
    renderDurationSeconds: reqDbl(),
    ttsEngine: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitEditorialSignoff = defineCreateObjectAction({
  objectType: objEditorialSignoff,
  apiName: "submit-editorial-signoff",
  displayName: "Submit Editorial Sign-off",
  description: "Record a human editorial approval or rejection decision gating publication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approverId: reqStr(),
    decision: reqStr(),
    reviewNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRenderedVideo = defineCreateObjectAction({
  objectType: objRenderedVideo,
  apiName: "publish-rendered-video",
  displayName: "Publish Rendered Video",
  description: "Publish an approved rendered video to YouTube, enforcing egress-permitted governance checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    youtubeVideoId: reqStr(),
    renderDurationSeconds: reqDbl(),
    ttsEngine: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
