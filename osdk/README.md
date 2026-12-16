<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-newscaster — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-newscaster-v1`
- **Display Name**: Itonami Newscaster Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiNewscasterToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiNewscasterToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SourceArticle` (PK: `entityId`) — A provenance-tracked news article ingested from A-layer feeds or social posts via app-aozora.
- `ChannelRundown` (PK: `entityId`) — A daily broadcast schedule (編成表) listing ordered segments for a broadcast channel.
- `AnchorScript` (PK: `entityId`) — An LLM-generated anchor reading script tied to a specific rundown segment.
- `RenderedVideo` (PK: `entityId`) — A YouTube-ready video artifact produced by TTS and rendering pipelines.
- `EditorialSignoff` (PK: `entityId`) — A human editorial approval record (放送考査) gating publication of rendered content.
- `BroadcastChannel` (PK: `entityId`) — A logical broadcast channel definition with editorial governance configuration.
