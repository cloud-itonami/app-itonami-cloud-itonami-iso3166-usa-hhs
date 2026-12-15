import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryAnchor } from './RegulatoryAnchor.js';
import type { AbsenceCheck } from './AbsenceCheck.js';
import type { ComplianceOoyake } from './ComplianceOoyake.js';
import type { ComplianceArtifact } from './ComplianceArtifact.js';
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

export namespace ComplianceDomain {
  export type PropertyKeys =
    | 'anchorCount'
    | 'createdAt'
    | 'domainDescription'
    | 'domainId'
    | 'domainName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDistinct'
    | 'ooyakeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly absenceChecks: AbsenceCheck.ObjectSet;
    readonly anchors: RegulatoryAnchor.ObjectSet;
    readonly artifacts: ComplianceArtifact.ObjectSet;
    readonly governingOoyake: $SingleLinkAccessor<ComplianceOoyake>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnchorCount'
     */
    readonly anchorCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainDescription'
     */
    readonly domainDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainId'
     */
    readonly domainId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DomainName'
     */
    readonly domainName: $PropType['string'] | undefined;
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
     *   display name: 'IsDistinct'
     */
    readonly isDistinct: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OoyakeId'
     */
    readonly ooyakeId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ComplianceDomain, ComplianceDomain.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceDomain.Props = keyof ComplianceDomain.Props,
  > = $Osdk.Instance<ComplianceDomain, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceDomain.Props = keyof ComplianceDomain.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceDomain extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceDomain';
  primaryKeyApiName: 'domainId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceDomain.ObjectSet;
    props: ComplianceDomain.Props;
    linksType: ComplianceDomain.Links;
    strictProps: ComplianceDomain.StrictProps;
    requiredProps: 'domainId';
    apiName: 'ComplianceDomain';
    description: 'A distinct regulatory domain within HHS that must not be collapsed into a single paperwork story (e.g., HIPAA Privacy/Security, CMS program rules, SUD confidentiality, Uniform Guid';
    displayName: 'Compliance Domain';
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
      absenceChecks: $ObjectMetadata.Link<AbsenceCheck, true>;
      anchors: $ObjectMetadata.Link<RegulatoryAnchor, true>;
      artifacts: $ObjectMetadata.Link<ComplianceArtifact, true>;
      governingOoyake: $ObjectMetadata.Link<ComplianceOoyake, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'domainId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnchorCount'
       */
      anchorCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainDescription'
       */
      domainDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainId'
       */
      domainId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainName'
       */
      domainName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsDistinct'
       */
      isDistinct: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OoyakeId'
       */
      ooyakeId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.ComplianceDomain';
    status: 'ACTIVE';
    titleProperty: 'domainId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceDomain = {
  type: 'object',
  apiName: 'ComplianceDomain',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'domainId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceDomain',
  },
} satisfies ComplianceDomain & { internalDoNotUseMetadata: { rid: string } } as ComplianceDomain;
