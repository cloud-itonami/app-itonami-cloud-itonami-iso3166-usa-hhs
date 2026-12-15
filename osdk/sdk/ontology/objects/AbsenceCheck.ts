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

export namespace AbsenceCheck {
  export type PropertyKeys =
    | 'absenceId'
    | 'checkedAt'
    | 'checkedSourceUrl'
    | 'createdAt'
    | 'domainId'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedProvision'
    | 'governanceStatus'
    | 'isConfirmedAbsent'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly domain: $SingleLinkAccessor<ComplianceDomain>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AbsenceId'
     */
    readonly absenceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CheckedAt'
     */
    readonly checkedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckedSourceUrl'
     */
    readonly checkedSourceUrl: $PropType['string'] | undefined;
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
     *   display name: 'ExpectedProvision'
     */
    readonly expectedProvision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConfirmedAbsent'
     */
    readonly isConfirmedAbsent: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AbsenceCheck, AbsenceCheck.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AbsenceCheck.Props = keyof AbsenceCheck.Props,
  > = $Osdk.Instance<AbsenceCheck, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AbsenceCheck.Props = keyof AbsenceCheck.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AbsenceCheck extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AbsenceCheck';
  primaryKeyApiName: 'absenceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AbsenceCheck.ObjectSet;
    props: AbsenceCheck.Props;
    linksType: AbsenceCheck.Links;
    strictProps: AbsenceCheck.StrictProps;
    requiredProps: 'absenceId';
    apiName: 'AbsenceCheck';
    description: 'A verified record that a specific regulatory provision does NOT exist in the cited source, preventing false assumptions.';
    displayName: 'Absence Check';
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
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'absenceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AbsenceId'
       */
      absenceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckedAt'
       */
      checkedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckedSourceUrl'
       */
      checkedSourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExpectedProvision'
       */
      expectedProvision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConfirmedAbsent'
       */
      isConfirmedAbsent: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.AbsenceCheck';
    status: 'ACTIVE';
    titleProperty: 'absenceId';
    type: 'object';
    visibility: undefined;
  };
}

export const AbsenceCheck = {
  type: 'object',
  apiName: 'AbsenceCheck',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'absenceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AbsenceCheck',
  },
} satisfies AbsenceCheck & { internalDoNotUseMetadata: { rid: string } } as AbsenceCheck;
