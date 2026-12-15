import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logMonitoringEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventCode: {
      displayName: 'EventCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventTimestamp: {
      displayName: 'EventTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    responseDurationSeconds: {
      displayName: 'ResponseDurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sensorZone: {
      displayName: 'SensorZone';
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
    verified: {
      displayName: 'Verified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Record a new monitoring event captured by a security system including zone, timestamp, and verification status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventCode: ActionParam.PrimitiveType<'string'>;

    readonly eventTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly responseDurationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sensorZone: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verified?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new monitoring event captured by a security system including zone, timestamp, and verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logMonitoringEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logMonitoringEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new monitoring event captured by a security system including zone, timestamp, and verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventCode
 * @param {ActionParam.PrimitiveType<"timestamp">} eventTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [responseDurationSeconds]
 * @param {ActionParam.PrimitiveType<"string">} sensorZone
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verified]
 */
export interface logMonitoringEvent extends ActionDefinition<logMonitoringEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logMonitoringEvent';
    description: 'Record a new monitoring event captured by a security system including zone, timestamp, and verification status.';
    displayName: 'Log Monitoring Event';
    modifiedEntities: {
      MonitoringLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logMonitoringEvent.ParamsDefinition;
    rid: 'ri.action.log-monitoring-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-monitoring-event';

    signatures: logMonitoringEvent.Signatures;
  };
  apiName: 'logMonitoringEvent';
  type: 'action';
  unsanitizedApiName: 'log-monitoring-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const logMonitoringEvent: logMonitoringEvent = {
  apiName: 'logMonitoringEvent',
  type: 'action',
  unsanitizedApiName: 'log-monitoring-event',
  osdkMetadata: $osdkMetadata,
};
