import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRegulatoryAnchor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorId: {
      displayName: 'AnchorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cfrPart: {
      displayName: 'CfrPart';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cfrSection: {
      displayName: 'CfrSection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cfrTitle: {
      displayName: 'CfrTitle';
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
    domainId: {
      displayName: 'DomainId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    labelDescription: {
      displayName: 'LabelDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    officialUrl: {
      displayName: 'OfficialUrl';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Re-verify a regulatory anchor against the official source, updating the verifiedAt timestamp and isLive status.
   */
  export interface Params {
    readonly anchorId: ActionParam.PrimitiveType<'string'>;

    readonly cfrPart: ActionParam.PrimitiveType<'string'>;

    readonly cfrSection: ActionParam.PrimitiveType<'string'>;

    readonly cfrTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly labelDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly officialUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verify a regulatory anchor against the official source, updating the verifiedAt timestamp and isLive status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRegulatoryAnchor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRegulatoryAnchor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verify a regulatory anchor against the official source, updating the verifiedAt timestamp and isLive status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} anchorId
 * @param {ActionParam.PrimitiveType<"string">} cfrPart
 * @param {ActionParam.PrimitiveType<"string">} cfrSection
 * @param {ActionParam.PrimitiveType<"string">} cfrTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [domainId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [labelDescription]
 * @param {ActionParam.PrimitiveType<"string">} [officialUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyRegulatoryAnchor extends ActionDefinition<verifyRegulatoryAnchor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRegulatoryAnchor';
    description: 'Re-verify a regulatory anchor against the official source, updating the verifiedAt timestamp and isLive status.';
    displayName: 'Verify Regulatory Anchor';
    modifiedEntities: {
      RegulatoryAnchor: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRegulatoryAnchor.ParamsDefinition;
    rid: 'ri.action.verify-regulatory-anchor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-regulatory-anchor';

    signatures: verifyRegulatoryAnchor.Signatures;
  };
  apiName: 'verifyRegulatoryAnchor';
  type: 'action';
  unsanitizedApiName: 'verify-regulatory-anchor';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRegulatoryAnchor: verifyRegulatoryAnchor = {
  apiName: 'verifyRegulatoryAnchor',
  type: 'action',
  unsanitizedApiName: 'verify-regulatory-anchor',
  osdkMetadata: $osdkMetadata,
};
