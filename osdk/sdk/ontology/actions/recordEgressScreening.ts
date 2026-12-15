import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordEgressScreening {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exitRouteCount: {
      displayName: 'ExitRouteCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    maxOccupancy: {
      displayName: 'MaxOccupancy';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningPassed: {
      displayName: 'ScreeningPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Logs an emergency egress route and capacity screening result for a venue.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitRouteCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly maxOccupancy: ActionParam.PrimitiveType<'integer'>;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs an emergency egress route and capacity screening result for a venue.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordEgressScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordEgressScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs an emergency egress route and capacity screening result for a venue.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} exitRouteCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} maxOccupancy
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"boolean">} [screeningPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordEgressScreening extends ActionDefinition<recordEgressScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordEgressScreening';
    description: 'Logs an emergency egress route and capacity screening result for a venue.';
    displayName: 'Record Egress Screening';
    modifiedEntities: {
      EmergencyEgressScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: recordEgressScreening.ParamsDefinition;
    rid: 'ri.action.record-egress-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-egress-screening';

    signatures: recordEgressScreening.Signatures;
  };
  apiName: 'recordEgressScreening';
  type: 'action';
  unsanitizedApiName: 'record-egress-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordEgressScreening: recordEgressScreening = {
  apiName: 'recordEgressScreening',
  type: 'action',
  unsanitizedApiName: 'record-egress-screening',
  osdkMetadata: $osdkMetadata,
};
