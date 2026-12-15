import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSecurityConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernCode: {
      displayName: 'ConcernCode';
      multiplicity: false;
      nullable: false;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    raisedAt: {
      displayName: 'RaisedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    resolved: {
      displayName: 'Resolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Raise a new security concern flag against a monitored system with severity and notes.
   */
  export interface Params {
    readonly concernCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly raisedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly resolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Raise a new security concern flag against a monitored system with severity and notes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSecurityConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSecurityConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Raise a new security concern flag against a monitored system with severity and notes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} concernCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"timestamp">} raisedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [resolved]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSecurityConcern extends ActionDefinition<flagSecurityConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSecurityConcern';
    description: 'Raise a new security concern flag against a monitored system with severity and notes.';
    displayName: 'Flag Security Concern';
    modifiedEntities: {
      SecurityConcernFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSecurityConcern.ParamsDefinition;
    rid: 'ri.action.flag-security-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-security-concern';

    signatures: flagSecurityConcern.Signatures;
  };
  apiName: 'flagSecurityConcern';
  type: 'action';
  unsanitizedApiName: 'flag-security-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSecurityConcern: flagSecurityConcern = {
  apiName: 'flagSecurityConcern',
  type: 'action',
  unsanitizedApiName: 'flag-security-concern',
  osdkMetadata: $osdkMetadata,
};
