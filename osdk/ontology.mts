import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-newscaster under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSourceArticle = defineObject({
  apiName: "SourceArticle",
  displayName: "Source Article",
  pluralDisplayName: "Source Articles",
  description: "A durable ground datom ingested from the A-layer news pipeline or app-aozora social posts, serving as provenance for broadcast segments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    provenance: str(),
    rightsPolicy: str(),
    relevanceScore: dbl(),
    ingestedAt: ts(),
    isSocialPost: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChannelRundown = defineObject({
  apiName: "ChannelRundown",
  displayName: "Channel Rundown",
  pluralDisplayName: "Channel Rundowns",
  description: "A daily broadcast schedule (編成表) that sequences segments for a given broadcast day, mapping source articles to air slots.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    broadcastDate: str(),
    segmentCount: int(),
    fleetPulseSlot: int(),
    status: str(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnchorScript = defineObject({
  apiName: "AnchorScript",
  displayName: "Anchor Script",
  pluralDisplayName: "Anchor Scripts",
  description: "The generated anchor narration script for a specific rundown segment, produced by the anchor-LLM pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentIndex: int(),
    scriptText: str(),
    wordCount: int(),
    estimatedDurationSec: dbl(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderedVideo = defineObject({
  apiName: "RenderedVideo",
  displayName: "Rendered Video",
  pluralDisplayName: "Rendered Videos",
  description: "A YouTube-ready video artifact produced by the render pipeline from an anchor script and TTS output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    youtubeVideoId: str(),
    renderDurationSec: dbl(),
    resolution: str(),
    ttsEngine: str(),
    renderedAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditorialSignoff = defineObject({
  apiName: "EditorialSignoff",
  displayName: "Editorial Sign-off",
  pluralDisplayName: "Editorial Sign-offs",
  description: "A human editorial approval record (放送考査) that gates publication of a rendered video through the EditorialGovernor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    approverId: str(),
    decision: str(),
    feedbackNotes: str(),
    reviewedAt: ts(),
    governorVerdict: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBroadcastChannel = defineObject({
  apiName: "BroadcastChannel",
  displayName: "Broadcast Channel",
  pluralDisplayName: "Broadcast Channels",
  description: "A persistent channel entity (編成表 as data) that accumulates rundowns, scripts, and published videos over time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    channelName: str(),
    totalPublishedVideos: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceArticleFeedsRundown = defineLink({
  apiName: "sourceArticleFeedsRundown",
  one: {
    object: objSourceArticle,
    metadata: {
      apiName: "sourceArticles",
      displayName: "sourceArticles",
      pluralDisplayName: "sourceArticles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChannelRundown,
    metadata: {
      apiName: "rundowns",
      displayName: "rundowns",
      pluralDisplayName: "rundowns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRundownContainsAnchorScript = defineLink({
  apiName: "rundownContainsAnchorScript",
  one: {
    object: objChannelRundown,
    metadata: {
      apiName: "anchorScripts",
      displayName: "anchorScripts",
      pluralDisplayName: "anchorScripts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnchorScript,
    metadata: {
      apiName: "rundown",
      displayName: "rundown",
      pluralDisplayName: "rundown",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAnchorScriptRendersVideo = defineLink({
  apiName: "anchorScriptRendersVideo",
  one: {
    object: objAnchorScript,
    metadata: {
      apiName: "renderedVideos",
      displayName: "renderedVideos",
      pluralDisplayName: "renderedVideos",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderedVideo,
    metadata: {
      apiName: "anchorScript",
      displayName: "anchorScript",
      pluralDisplayName: "anchorScript",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRenderedVideoRequiresSignoff = defineLink({
  apiName: "renderedVideoRequiresSignoff",
  one: {
    object: objRenderedVideo,
    metadata: {
      apiName: "editorialSignoffs",
      displayName: "editorialSignoffs",
      pluralDisplayName: "editorialSignoffs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEditorialSignoff,
    metadata: {
      apiName: "renderedVideo",
      displayName: "renderedVideo",
      pluralDisplayName: "renderedVideo",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBroadcastChannelOwnsRundown = defineLink({
  apiName: "broadcastChannelOwnsRundown",
  one: {
    object: objBroadcastChannel,
    metadata: {
      apiName: "rundowns",
      displayName: "rundowns",
      pluralDisplayName: "rundowns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChannelRundown,
    metadata: {
      apiName: "broadcastChannel",
      displayName: "broadcastChannel",
      pluralDisplayName: "broadcastChannel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestSourceArticle = defineCreateObjectAction({
  objectType: objSourceArticle,
  apiName: "ingest-source-article",
  displayName: "Ingest Source Article",
  description: "Ingest a new article or social post as a durable ground datom, always-on observation step.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    provenance: reqStr(),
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
  description: "Invoke the anchor-LLM to produce a daily broadcast schedule from ingested source articles.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    broadcastDate: reqStr(),
    segmentCount: reqInt(),
    fleetPulseSlot: reqInt(),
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
  description: "Trigger the render pipeline to produce a YouTube-ready video from an anchor script and TTS output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    youtubeVideoId: reqStr(),
    renderDurationSec: reqDbl(),
    resolution: reqStr(),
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
  description: "Record a human editorial approval or rejection decision through the EditorialGovernor gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    approverId: reqStr(),
    decision: reqStr(),
    feedbackNotes: reqStr(),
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
  description: "Upload and publish a rendered video to YouTube after editorial sign-off is approved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    youtubeVideoId: reqStr(),
    renderDurationSec: reqDbl(),
    resolution: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
