import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateChannelRundown {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    broadcastDate: {
      displayName: 'BroadcastDate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    fleetPulseSlot: {
      displayName: 'FleetPulseSlot';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    segmentCount: {
      displayName: 'SegmentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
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
   * Invoke the anchor-LLM to produce a daily broadcast schedule from ingested source articles.
   */
  export interface Params {
    readonly broadcastDate: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fleetPulseSlot: ActionParam.PrimitiveType<'integer'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly segmentCount: ActionParam.PrimitiveType<'integer'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invoke the anchor-LLM to produce a daily broadcast schedule from ingested source articles.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateChannelRundown.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateChannelRundown.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invoke the anchor-LLM to produce a daily broadcast schedule from ingested source articles.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} broadcastDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} fleetPulseSlot
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} segmentCount
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateChannelRundown extends ActionDefinition<generateChannelRundown.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateChannelRundown';
    description: 'Invoke the anchor-LLM to produce a daily broadcast schedule from ingested source articles.';
    displayName: 'Generate Channel Rundown';
    modifiedEntities: {
      ChannelRundown: {
        created: true;
        modified: false;
      };
    };
    parameters: generateChannelRundown.ParamsDefinition;
    rid: 'ri.action.generate-channel-rundown';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-channel-rundown';

    signatures: generateChannelRundown.Signatures;
  };
  apiName: 'generateChannelRundown';
  type: 'action';
  unsanitizedApiName: 'generate-channel-rundown';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateChannelRundown: generateChannelRundown = {
  apiName: 'generateChannelRundown',
  type: 'action',
  unsanitizedApiName: 'generate-channel-rundown',
  osdkMetadata: $osdkMetadata,
};
