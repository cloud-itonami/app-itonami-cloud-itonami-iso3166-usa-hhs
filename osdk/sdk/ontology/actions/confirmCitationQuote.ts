import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmCitationQuote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorId: {
      displayName: 'AnchorId';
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
    isByteExact: {
      displayName: 'IsByteExact';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    quotedText: {
      displayName: 'QuotedText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quoteId: {
      displayName: 'QuoteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceAnchorId: {
      displayName: 'SourceAnchorId';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Confirm that a citation quote matches the official source byte-for-byte, updating isByteExact and verifiedAt.
   */
  export interface Params {
    readonly anchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isByteExact?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly quotedText: ActionParam.PrimitiveType<'string'>;

    readonly quoteId: ActionParam.PrimitiveType<'string'>;

    readonly sourceAnchorId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirm that a citation quote matches the official source byte-for-byte, updating isByteExact and verifiedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmCitationQuote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmCitationQuote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Confirm that a citation quote matches the official source byte-for-byte, updating isByteExact and verifiedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [anchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isByteExact]
 * @param {ActionParam.PrimitiveType<"string">} quotedText
 * @param {ActionParam.PrimitiveType<"string">} quoteId
 * @param {ActionParam.PrimitiveType<"string">} sourceAnchorId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface confirmCitationQuote extends ActionDefinition<confirmCitationQuote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmCitationQuote';
    description: 'Confirm that a citation quote matches the official source byte-for-byte, updating isByteExact and verifiedAt.';
    displayName: 'Confirm Citation Quote';
    modifiedEntities: {
      CitationQuote: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmCitationQuote.ParamsDefinition;
    rid: 'ri.action.confirm-citation-quote';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-citation-quote';

    signatures: confirmCitationQuote.Signatures;
  };
  apiName: 'confirmCitationQuote';
  type: 'action';
  unsanitizedApiName: 'confirm-citation-quote';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmCitationQuote: confirmCitationQuote = {
  apiName: 'confirmCitationQuote',
  type: 'action',
  unsanitizedApiName: 'confirm-citation-quote',
  osdkMetadata: $osdkMetadata,
};
