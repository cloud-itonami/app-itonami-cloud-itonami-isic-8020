import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MonitoredSystem } from './MonitoredSystem.js';
import type { EquipmentSupplyRecord } from './EquipmentSupplyRecord.js';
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

export namespace InstallationSchedule {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'phaseCount'
    | 'plannedEndDate'
    | 'plannedStartDate'
    | 'roboticsAssisted'
    | 'scheduleCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredSystems: MonitoredSystem.ObjectSet;
    readonly installationSchedule: $SingleLinkAccessor<EquipmentSupplyRecord>;
  }

  export interface Props {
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'PhaseCount'
     */
    readonly phaseCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedEndDate'
     */
    readonly plannedEndDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlannedStartDate'
     */
    readonly plannedStartDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoboticsAssisted'
     */
    readonly roboticsAssisted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleCode'
     */
    readonly scheduleCode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<InstallationSchedule, InstallationSchedule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstallationSchedule.Props = keyof InstallationSchedule.Props,
  > = $Osdk.Instance<InstallationSchedule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InstallationSchedule.Props = keyof InstallationSchedule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InstallationSchedule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InstallationSchedule';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InstallationSchedule.ObjectSet;
    props: InstallationSchedule.Props;
    linksType: InstallationSchedule.Links;
    strictProps: InstallationSchedule.StrictProps;
    requiredProps: 'entityId';
    apiName: 'InstallationSchedule';
    description: 'A planned timeline for deploying and commissioning a security system at a site.';
    displayName: 'Installation Schedule';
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
      coveredSystems: $ObjectMetadata.Link<MonitoredSystem, true>;
      installationSchedule: $ObjectMetadata.Link<EquipmentSupplyRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'PhaseCount'
       */
      phaseCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedEndDate'
       */
      plannedEndDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlannedStartDate'
       */
      plannedStartDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoboticsAssisted'
       */
      roboticsAssisted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleCode'
       */
      scheduleCode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.InstallationSchedule';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const InstallationSchedule = {
  type: 'object',
  apiName: 'InstallationSchedule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InstallationSchedule',
  },
} satisfies InstallationSchedule & { internalDoNotUseMetadata: { rid: string } } as InstallationSchedule;
