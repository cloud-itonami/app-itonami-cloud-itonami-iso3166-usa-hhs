import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerComplianceDomain {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorCount: {
      displayName: 'AnchorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    domainDescription: {
      displayName: 'DomainDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    domainId: {
      displayName: 'DomainId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    domainName: {
      displayName: 'DomainName';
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
    isDistinct: {
      displayName: 'IsDistinct';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ooyakeId: {
      displayName: 'OoyakeId';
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
   * Register a new distinct compliance domain within the HHS regulatory catalog, ensuring it is not collapsed with adjacent domains.
   */
  export interface Params {
    readonly anchorCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainDescription: ActionParam.PrimitiveType<'string'>;

    readonly domainId: ActionParam.PrimitiveType<'string'>;

    readonly domainName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDistinct?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ooyakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new distinct compliance domain within the HHS regulatory catalog, ensuring it is not collapsed with adjacent domains.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerComplianceDomain.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerComplianceDomain.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new distinct compliance domain within the HHS regulatory catalog, ensuring it is not collapsed with adjacent domains.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} anchorCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} domainDescription
 * @param {ActionParam.PrimitiveType<"string">} domainId
 * @param {ActionParam.PrimitiveType<"string">} domainName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDistinct]
 * @param {ActionParam.PrimitiveType<"string">} [ooyakeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerComplianceDomain extends ActionDefinition<registerComplianceDomain.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerComplianceDomain';
    description: 'Register a new distinct compliance domain within the HHS regulatory catalog, ensuring it is not collapsed with adjacent domains.';
    displayName: 'Register Compliance Domain';
    modifiedEntities: {
      ComplianceDomain: {
        created: true;
        modified: false;
      };
    };
    parameters: registerComplianceDomain.ParamsDefinition;
    rid: 'ri.action.register-compliance-domain';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-compliance-domain';

    signatures: registerComplianceDomain.Signatures;
  };
  apiName: 'registerComplianceDomain';
  type: 'action';
  unsanitizedApiName: 'register-compliance-domain';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerComplianceDomain: registerComplianceDomain = {
  apiName: 'registerComplianceDomain',
  type: 'action',
  unsanitizedApiName: 'register-compliance-domain',
  osdkMetadata: $osdkMetadata,
};
