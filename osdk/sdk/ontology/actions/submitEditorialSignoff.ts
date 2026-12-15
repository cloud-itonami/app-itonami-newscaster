import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitEditorialSignoff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approverId: {
      displayName: 'ApproverId';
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
    decision: {
      displayName: 'Decision';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    feedbackNotes: {
      displayName: 'FeedbackNotes';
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
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewedAt: {
      displayName: 'ReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Record a human editorial approval or rejection decision through the EditorialGovernor gate.
   */
  export interface Params {
    readonly approverId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedbackNotes: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a human editorial approval or rejection decision through the EditorialGovernor gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitEditorialSignoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitEditorialSignoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a human editorial approval or rejection decision through the EditorialGovernor gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approverId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} feedbackNotes
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorVerdict]
 * @param {ActionParam.PrimitiveType<"timestamp">} [reviewedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitEditorialSignoff extends ActionDefinition<submitEditorialSignoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitEditorialSignoff';
    description: 'Record a human editorial approval or rejection decision through the EditorialGovernor gate.';
    displayName: 'Submit Editorial Sign-off';
    modifiedEntities: {
      EditorialSignoff: {
        created: true;
        modified: false;
      };
    };
    parameters: submitEditorialSignoff.ParamsDefinition;
    rid: 'ri.action.submit-editorial-signoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-editorial-signoff';

    signatures: submitEditorialSignoff.Signatures;
  };
  apiName: 'submitEditorialSignoff';
  type: 'action';
  unsanitizedApiName: 'submit-editorial-signoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitEditorialSignoff: submitEditorialSignoff = {
  apiName: 'submitEditorialSignoff',
  type: 'action',
  unsanitizedApiName: 'submit-editorial-signoff',
  osdkMetadata: $osdkMetadata,
};
