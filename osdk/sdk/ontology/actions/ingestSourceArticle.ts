import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestSourceArticle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isSocialPost: {
      displayName: 'IsSocialPost';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provenance: {
      displayName: 'Provenance';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relevanceScore: {
      displayName: 'RelevanceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    rightsPolicy: {
      displayName: 'RightsPolicy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Ingest a new article or social post as a durable ground datom, always-on observation step.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isSocialPost?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provenance: ActionParam.PrimitiveType<'string'>;

    readonly relevanceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly rightsPolicy: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new article or social post as a durable ground datom, always-on observation step.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestSourceArticle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestSourceArticle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new article or social post as a durable ground datom, always-on observation step.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isSocialPost]
 * @param {ActionParam.PrimitiveType<"string">} provenance
 * @param {ActionParam.PrimitiveType<"double">} [relevanceScore]
 * @param {ActionParam.PrimitiveType<"string">} rightsPolicy
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestSourceArticle extends ActionDefinition<ingestSourceArticle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestSourceArticle';
    description: 'Ingest a new article or social post as a durable ground datom, always-on observation step.';
    displayName: 'Ingest Source Article';
    modifiedEntities: {
      SourceArticle: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestSourceArticle.ParamsDefinition;
    rid: 'ri.action.ingest-source-article';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-source-article';

    signatures: ingestSourceArticle.Signatures;
  };
  apiName: 'ingestSourceArticle';
  type: 'action';
  unsanitizedApiName: 'ingest-source-article';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestSourceArticle: ingestSourceArticle = {
  apiName: 'ingestSourceArticle',
  type: 'action',
  unsanitizedApiName: 'ingest-source-article',
  osdkMetadata: $osdkMetadata,
};
