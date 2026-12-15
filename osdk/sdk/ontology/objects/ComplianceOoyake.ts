import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceDomain } from './ComplianceDomain.js';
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

export namespace ComplianceOoyake {
  export type PropertyKeys =
    | 'contactPage'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'headRole'
    | 'iso3166Code'
    | 'officialName'
    | 'officialUrl'
    | 'ooyakeId'
    | 'parentIso3166Code'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governedDomains: ComplianceDomain.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContactPage'
     */
    readonly contactPage: $PropType['string'] | undefined;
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
     *   display name: 'HeadRole'
     */
    readonly headRole: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166Code'
     */
    readonly iso3166Code: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfficialName'
     */
    readonly officialName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfficialUrl'
     */
    readonly officialUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OoyakeId'
     */
    readonly ooyakeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ParentIso3166Code'
     */
    readonly parentIso3166Code: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ComplianceOoyake, ComplianceOoyake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceOoyake.Props = keyof ComplianceOoyake.Props,
  > = $Osdk.Instance<ComplianceOoyake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceOoyake.Props = keyof ComplianceOoyake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceOoyake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceOoyake';
  primaryKeyApiName: 'ooyakeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceOoyake.ObjectSet;
    props: ComplianceOoyake.Props;
    linksType: ComplianceOoyake.Links;
    strictProps: ComplianceOoyake.StrictProps;
    requiredProps: 'ooyakeId';
    apiName: 'ComplianceOoyake';
    description: 'An organization entity within the HHS compliance navigation blueprint, representing the official agency or a forkable OSS operator.';
    displayName: 'Compliance Organization';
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
      governedDomains: $ObjectMetadata.Link<ComplianceDomain, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ooyakeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContactPage'
       */
      contactPage: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HeadRole'
       */
      headRole: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166Code'
       */
      iso3166Code: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficialName'
       */
      officialName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficialUrl'
       */
      officialUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OoyakeId'
       */
      ooyakeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParentIso3166Code'
       */
      parentIso3166Code: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ComplianceOoyake';
    status: 'ACTIVE';
    titleProperty: 'ooyakeId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceOoyake = {
  type: 'object',
  apiName: 'ComplianceOoyake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ooyakeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceOoyake',
  },
} satisfies ComplianceOoyake & { internalDoNotUseMetadata: { rid: string } } as ComplianceOoyake;
