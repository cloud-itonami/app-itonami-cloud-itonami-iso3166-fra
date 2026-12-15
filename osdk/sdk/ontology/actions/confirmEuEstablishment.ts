import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmEuEstablishment {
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
    euEstablishmentVerified: {
      displayName: 'EuEstablishmentVerified';
      multiplicity: false;
      nullable: true;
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
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    siretNumber: {
      displayName: 'SiretNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siretVerified: {
      displayName: 'SiretVerified';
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
   * Verifies and records EU single-market establishment status, clearing the eu-establishment-missing HARD gate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly euEstablishmentVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly siretNumber: ActionParam.PrimitiveType<'string'>;

    readonly siretVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies and records EU single-market establishment status, clearing the eu-establishment-missing HARD gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmEuEstablishment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmEuEstablishment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies and records EU single-market establishment status, clearing the eu-establishment-missing HARD gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [euEstablishmentVerified]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} siretNumber
 * @param {ActionParam.PrimitiveType<"boolean">} [siretVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmEuEstablishment extends ActionDefinition<confirmEuEstablishment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmEuEstablishment';
    description: 'Verifies and records EU single-market establishment status, clearing the eu-establishment-missing HARD gate.';
    displayName: 'Confirm EU Establishment';
    modifiedEntities: {
      StatutoryRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmEuEstablishment.ParamsDefinition;
    rid: 'ri.action.confirm-eu-establishment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-eu-establishment';

    signatures: confirmEuEstablishment.Signatures;
  };
  apiName: 'confirmEuEstablishment';
  type: 'action';
  unsanitizedApiName: 'confirm-eu-establishment';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmEuEstablishment: confirmEuEstablishment = {
  apiName: 'confirmEuEstablishment',
  type: 'action',
  unsanitizedApiName: 'confirm-eu-establishment',
  osdkMetadata: $osdkMetadata,
};
