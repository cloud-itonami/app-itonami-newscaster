import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderAnchorVideo {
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
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    renderDurationSec: {
      displayName: 'RenderDurationSec';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    renderedAt: {
      displayName: 'RenderedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    resolution: {
      displayName: 'Resolution';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ttsEngine: {
      displayName: 'TtsEngine';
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
    youtubeVideoId: {
      displayName: 'YoutubeVideoId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Trigger the render pipeline to produce a YouTube-ready video from an anchor script and TTS output.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly renderDurationSec: ActionParam.PrimitiveType<'double'>;

    readonly renderedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly resolution: ActionParam.PrimitiveType<'string'>;

    readonly ttsEngine?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly youtubeVideoId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger the render pipeline to produce a YouTube-ready video from an anchor script and TTS output.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderAnchorVideo.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderAnchorVideo.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger the render pipeline to produce a YouTube-ready video from an anchor script and TTS output.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"double">} renderDurationSec
 * @param {ActionParam.PrimitiveType<"timestamp">} [renderedAt]
 * @param {ActionParam.PrimitiveType<"string">} resolution
 * @param {ActionParam.PrimitiveType<"string">} [ttsEngine]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} youtubeVideoId
 */
export interface renderAnchorVideo extends ActionDefinition<renderAnchorVideo.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderAnchorVideo';
    description: 'Trigger the render pipeline to produce a YouTube-ready video from an anchor script and TTS output.';
    displayName: 'Render Anchor Video';
    modifiedEntities: {
      RenderedVideo: {
        created: true;
        modified: false;
      };
    };
    parameters: renderAnchorVideo.ParamsDefinition;
    rid: 'ri.action.render-anchor-video';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-anchor-video';

    signatures: renderAnchorVideo.Signatures;
  };
  apiName: 'renderAnchorVideo';
  type: 'action';
  unsanitizedApiName: 'render-anchor-video';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderAnchorVideo: renderAnchorVideo = {
  apiName: 'renderAnchorVideo',
  type: 'action',
  unsanitizedApiName: 'render-anchor-video',
  osdkMetadata: $osdkMetadata,
};
