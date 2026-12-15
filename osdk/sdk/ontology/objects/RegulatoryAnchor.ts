import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceDomain } from './ComplianceDomain.js';
import type { CitationQuote } from './CitationQuote.js';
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

export namespace RegulatoryAnchor {
  export type PropertyKeys =
    | 'anchorId'
    | 'cfrPart'
    | 'cfrSection'
    | 'cfrTitle'
    | 'createdAt'
    | 'domainId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'labelDescription'
    | 'officialUrl'
    | 'updatedAt'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly domain: $SingleLinkAccessor<ComplianceDomain>;
    readonly quotes: CitationQuote.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnchorId'
     */
    readonly anchorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CfrPart'
     */
    readonly cfrPart: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CfrSection'
     */
    readonly cfrSection: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CfrTitle'
     */
    readonly cfrTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainId'
     */
    readonly domainId: $PropType['string'] | undefined;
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
     *   display name: 'LabelDescription'
     */
    readonly labelDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfficialUrl'
     */
    readonly officialUrl: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegulatoryAnchor, RegulatoryAnchor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryAnchor.Props = keyof RegulatoryAnchor.Props,
  > = $Osdk.Instance<RegulatoryAnchor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryAnchor.Props = keyof RegulatoryAnchor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryAnchor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryAnchor';
  primaryKeyApiName: 'anchorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryAnchor.ObjectSet;
    props: RegulatoryAnchor.Props;
    linksType: RegulatoryAnchor.Links;
    strictProps: RegulatoryAnchor.StrictProps;
    requiredProps: 'anchorId';
    apiName: 'RegulatoryAnchor';
    description: 'A single verified regulatory citation from the HHS compliance catalog, anchored to a specific CFR title, part, or section.';
    displayName: 'Regulatory Anchor';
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
      domain: $ObjectMetadata.Link<ComplianceDomain, false>;
      quotes: $ObjectMetadata.Link<CitationQuote, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'anchorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnchorId'
       */
      anchorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CfrPart'
       */
      cfrPart: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CfrSection'
       */
      cfrSection: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CfrTitle'
       */
      cfrTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainId'
       */
      domainId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LabelDescription'
       */
      labelDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficialUrl'
       */
      officialUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RegulatoryAnchor';
    status: 'ACTIVE';
    titleProperty: 'anchorId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryAnchor = {
  type: 'object',
  apiName: 'RegulatoryAnchor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'anchorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryAnchor',
  },
} satisfies RegulatoryAnchor & { internalDoNotUseMetadata: { rid: string } } as RegulatoryAnchor;
