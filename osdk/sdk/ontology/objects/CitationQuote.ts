import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryAnchor } from './RegulatoryAnchor.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CitationQuote {
  export type PropertyKeys =
    | 'anchorId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isByteExact'
    | 'quotedText'
    | 'quoteId'
    | 'sourceAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly anchor: $SingleLinkAccessor<RegulatoryAnchor>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnchorId'
     */
    readonly anchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsByteExact'
     */
    readonly isByteExact: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuotedText'
     */
    readonly quotedText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuoteId'
     */
    readonly quoteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SourceAnchorId'
     */
    readonly sourceAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CitationQuote, CitationQuote.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CitationQuote.Props = keyof CitationQuote.Props,
  > = $Osdk.Instance<CitationQuote, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CitationQuote.Props = keyof CitationQuote.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CitationQuote extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CitationQuote';
  primaryKeyApiName: 'quoteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CitationQuote.ObjectSet;
    props: CitationQuote.Props;
    linksType: CitationQuote.Links;
    strictProps: CitationQuote.StrictProps;
    requiredProps: 'quoteId';
    apiName: 'CitationQuote';
    description: 'A byte-exact quote of live regulation text extracted from a regulatory anchor for verification purposes.';
    displayName: 'Citation Quote';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      anchor: $ObjectMetadata.Link<RegulatoryAnchor, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'quoteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnchorId'
       */
      anchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsByteExact'
       */
      isByteExact: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuotedText'
       */
      quotedText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuoteId'
       */
      quoteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceAnchorId'
       */
      sourceAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.CitationQuote';
    status: 'ACTIVE';
    titleProperty: 'quoteId';
    type: 'object';
    visibility: undefined;
  };
}

export const CitationQuote = {
  type: 'object',
  apiName: 'CitationQuote',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'quoteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CitationQuote',
  },
} satisfies CitationQuote & { internalDoNotUseMetadata: { rid: string } } as CitationQuote;
