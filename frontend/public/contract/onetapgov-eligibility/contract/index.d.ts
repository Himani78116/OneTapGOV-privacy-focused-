import type * as __compactRuntime from '@midnight-ntwrk/compact-runtime';

export type Witnesses<PS> = {
  getProfile(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, { age: bigint,
                                                                           income: bigint,
                                                                           percentage: bigint,
                                                                           landholdingHectares: bigint,
                                                                           isFarmer: boolean,
                                                                           isStudent: boolean,
                                                                           isWoman: boolean,
                                                                           isWorker: boolean,
                                                                           isMinority: boolean,
                                                                           isST: boolean,
                                                                           isSC: boolean,
                                                                           isOBC: boolean,
                                                                           isEntrepreneur: boolean,
                                                                           parentExServiceman: boolean,
                                                                           isFirstOrSecondChild: boolean
                                                                         }];
  getProfileNonce(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, Uint8Array];
  userSecret(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, Uint8Array];
}

export type ImpureCircuits<PS> = {
  evaluateEligibility(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
}

export type ProvableCircuits<PS> = {
  evaluateEligibility(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
}

export type PureCircuits = {
}

export type Circuits<PS> = {
  evaluateEligibility(context: __compactRuntime.CircuitContext<PS>): Promise<__compactRuntime.CircuitResults<PS, []>>;
}

export type Ledger = {
  schemeRules: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: bigint): boolean;
    lookup(key_0: bigint): { enabled: boolean,
                             requireFarmer: boolean,
                             requireStudent: boolean,
                             requireWoman: boolean,
                             requireWorker: boolean,
                             requireMinority: boolean,
                             requireST: boolean,
                             requireSC: boolean,
                             requireOBC: boolean,
                             requireEntrepreneur: boolean,
                             requireParentExServiceman: boolean,
                             requireFirstOrSecondChild: boolean,
                             hasMaxIncome: boolean,
                             maxIncome: bigint,
                             hasMinPercentage: boolean,
                             minPercentage: bigint,
                             hasAgeMin: boolean,
                             ageMin: bigint,
                             hasAgeMax: boolean,
                             ageMax: bigint,
                             hasLandMax: boolean,
                             landMax: bigint
                           };
    [Symbol.iterator](): Iterator<[bigint, { enabled: boolean,
  requireFarmer: boolean,
  requireStudent: boolean,
  requireWoman: boolean,
  requireWorker: boolean,
  requireMinority: boolean,
  requireST: boolean,
  requireSC: boolean,
  requireOBC: boolean,
  requireEntrepreneur: boolean,
  requireParentExServiceman: boolean,
  requireFirstOrSecondChild: boolean,
  hasMaxIncome: boolean,
  maxIncome: bigint,
  hasMinPercentage: boolean,
  minPercentage: bigint,
  hasAgeMin: boolean,
  ageMin: bigint,
  hasAgeMax: boolean,
  ageMax: bigint,
  hasLandMax: boolean,
  landMax: bigint
}]>
  };
  matchCommitments: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): Uint8Array;
    [Symbol.iterator](): Iterator<[Uint8Array, Uint8Array]>
  };
}

export type ContractReferenceLocations = any;

export declare const contractReferenceLocations : ContractReferenceLocations;

export declare class Contract<PS = any, W extends Witnesses<PS> = Witnesses<PS>> {
  witnesses: W;
  circuits: Circuits<PS>;
  impureCircuits: ImpureCircuits<PS>;
  provableCircuits: ProvableCircuits<PS>;
  constructor(witnesses: W);
  initialState(context: __compactRuntime.ConstructorContext<PS>): Promise<__compactRuntime.ConstructorResult<PS>>;
}

export declare function ledger(state: __compactRuntime.StateValue | __compactRuntime.ChargedState): Ledger;
export declare const pureCircuits: PureCircuits;
export declare const expectedVk: Record<string, string>;
