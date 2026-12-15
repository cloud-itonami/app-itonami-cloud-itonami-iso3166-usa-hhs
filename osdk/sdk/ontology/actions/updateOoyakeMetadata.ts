import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateOoyakeMetadata {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contactPage: {
      displayName: 'ContactPage';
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
    headRole: {
      displayName: 'HeadRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    officialName: {
      displayName: 'OfficialName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    officialUrl: {
      displayName: 'OfficialUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ooyakeId: {
      displayName: 'OoyakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parentIso3166Code: {
      displayName: 'ParentIso3166Code';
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
   * Update metadata for a compliance organization entity, including official URL, head role, and contact page.
   */
  export interface Params {
    readonly contactPage?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headRole: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code?: ActionParam.PrimitiveType<'string'> | null;

    readonly officialName: ActionParam.PrimitiveType<'string'>;

    readonly officialUrl: ActionParam.PrimitiveType<'string'>;

    readonly ooyakeId: ActionParam.PrimitiveType<'string'>;

    readonly parentIso3166Code?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update metadata for a compliance organization entity, including official URL, head role, and contact page.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateOoyakeMetadata.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateOoyakeMetadata.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update metadata for a compliance organization entity, including official URL, head role, and contact page.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [contactPage]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} headRole
 * @param {ActionParam.PrimitiveType<"string">} [iso3166Code]
 * @param {ActionParam.PrimitiveType<"string">} officialName
 * @param {ActionParam.PrimitiveType<"string">} officialUrl
 * @param {ActionParam.PrimitiveType<"string">} ooyakeId
 * @param {ActionParam.PrimitiveType<"string">} [parentIso3166Code]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateOoyakeMetadata extends ActionDefinition<updateOoyakeMetadata.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateOoyakeMetadata';
    description: 'Update metadata for a compliance organization entity, including official URL, head role, and contact page.';
    displayName: 'Update Organization Metadata';
    modifiedEntities: {
      ComplianceOoyake: {
        created: true;
        modified: false;
      };
    };
    parameters: updateOoyakeMetadata.ParamsDefinition;
    rid: 'ri.action.update-ooyake-metadata';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-ooyake-metadata';

    signatures: updateOoyakeMetadata.Signatures;
  };
  apiName: 'updateOoyakeMetadata';
  type: 'action';
  unsanitizedApiName: 'update-ooyake-metadata';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateOoyakeMetadata: updateOoyakeMetadata = {
  apiName: 'updateOoyakeMetadata',
  type: 'action',
  unsanitizedApiName: 'update-ooyake-metadata',
  osdkMetadata: $osdkMetadata,
};
