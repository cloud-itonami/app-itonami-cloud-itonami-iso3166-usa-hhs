import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAbsenceCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    absenceId: {
      displayName: 'AbsenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    checkedSourceUrl: {
      displayName: 'CheckedSourceUrl';
      multiplicity: false;
      nullable: true;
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
    expectedProvision: {
      displayName: 'ExpectedProvision';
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
    isConfirmedAbsent: {
      displayName: 'IsConfirmedAbsent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Record a new verification that a specific regulatory provision does not exist in the cited source.
   */
  export interface Params {
    readonly absenceId: ActionParam.PrimitiveType<'string'>;

    readonly checkedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly checkedSourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedProvision: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmedAbsent: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new verification that a specific regulatory provision does not exist in the cited source.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAbsenceCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAbsenceCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new verification that a specific regulatory provision does not exist in the cited source.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} absenceId
 * @param {ActionParam.PrimitiveType<"timestamp">} checkedAt
 * @param {ActionParam.PrimitiveType<"string">} [checkedSourceUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [domainId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} expectedProvision
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isConfirmedAbsent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAbsenceCheck extends ActionDefinition<recordAbsenceCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAbsenceCheck';
    description: 'Record a new verification that a specific regulatory provision does not exist in the cited source.';
    displayName: 'Record Absence Check';
    modifiedEntities: {
      AbsenceCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAbsenceCheck.ParamsDefinition;
    rid: 'ri.action.record-absence-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-absence-check';

    signatures: recordAbsenceCheck.Signatures;
  };
  apiName: 'recordAbsenceCheck';
  type: 'action';
  unsanitizedApiName: 'record-absence-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAbsenceCheck: recordAbsenceCheck = {
  apiName: 'recordAbsenceCheck',
  type: 'action',
  unsanitizedApiName: 'record-absence-check',
  osdkMetadata: $osdkMetadata,
};
