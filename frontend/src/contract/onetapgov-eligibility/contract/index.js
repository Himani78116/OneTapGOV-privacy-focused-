import * as __compactRuntime from '@midnight-ntwrk/compact-runtime';
__compactRuntime.checkRuntimeVersion('0.19.0');

const _descriptor_0 = new __compactRuntime.CompactTypeBytes(32);

const _descriptor_1 = new __compactRuntime.CompactTypeUnsignedInteger(65535n, 2);

const _descriptor_2 = __compactRuntime.CompactTypeBoolean;

const _descriptor_3 = new __compactRuntime.CompactTypeUnsignedInteger(999999999n, 4);

const _descriptor_4 = new __compactRuntime.CompactTypeUnsignedInteger(99n, 1);

const _descriptor_5 = new __compactRuntime.CompactTypeUnsignedInteger(119n, 1);

const _descriptor_6 = new __compactRuntime.CompactTypeUnsignedInteger(9999n, 2);

class _SchemeRule_0 {
  alignment() {
    return _descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_3.alignment().concat(_descriptor_2.alignment().concat(_descriptor_4.alignment().concat(_descriptor_2.alignment().concat(_descriptor_5.alignment().concat(_descriptor_2.alignment().concat(_descriptor_5.alignment().concat(_descriptor_2.alignment().concat(_descriptor_6.alignment())))))))))))))))))))));
  }
  fromValue(value_0) {
    return {
      enabled: _descriptor_2.fromValue(value_0),
      requireFarmer: _descriptor_2.fromValue(value_0),
      requireStudent: _descriptor_2.fromValue(value_0),
      requireWoman: _descriptor_2.fromValue(value_0),
      requireWorker: _descriptor_2.fromValue(value_0),
      requireMinority: _descriptor_2.fromValue(value_0),
      requireST: _descriptor_2.fromValue(value_0),
      requireSC: _descriptor_2.fromValue(value_0),
      requireOBC: _descriptor_2.fromValue(value_0),
      requireEntrepreneur: _descriptor_2.fromValue(value_0),
      requireParentExServiceman: _descriptor_2.fromValue(value_0),
      requireFirstOrSecondChild: _descriptor_2.fromValue(value_0),
      hasMaxIncome: _descriptor_2.fromValue(value_0),
      maxIncome: _descriptor_3.fromValue(value_0),
      hasMinPercentage: _descriptor_2.fromValue(value_0),
      minPercentage: _descriptor_4.fromValue(value_0),
      hasAgeMin: _descriptor_2.fromValue(value_0),
      ageMin: _descriptor_5.fromValue(value_0),
      hasAgeMax: _descriptor_2.fromValue(value_0),
      ageMax: _descriptor_5.fromValue(value_0),
      hasLandMax: _descriptor_2.fromValue(value_0),
      landMax: _descriptor_6.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_2.toValue(value_0.enabled).concat(_descriptor_2.toValue(value_0.requireFarmer).concat(_descriptor_2.toValue(value_0.requireStudent).concat(_descriptor_2.toValue(value_0.requireWoman).concat(_descriptor_2.toValue(value_0.requireWorker).concat(_descriptor_2.toValue(value_0.requireMinority).concat(_descriptor_2.toValue(value_0.requireST).concat(_descriptor_2.toValue(value_0.requireSC).concat(_descriptor_2.toValue(value_0.requireOBC).concat(_descriptor_2.toValue(value_0.requireEntrepreneur).concat(_descriptor_2.toValue(value_0.requireParentExServiceman).concat(_descriptor_2.toValue(value_0.requireFirstOrSecondChild).concat(_descriptor_2.toValue(value_0.hasMaxIncome).concat(_descriptor_3.toValue(value_0.maxIncome).concat(_descriptor_2.toValue(value_0.hasMinPercentage).concat(_descriptor_4.toValue(value_0.minPercentage).concat(_descriptor_2.toValue(value_0.hasAgeMin).concat(_descriptor_5.toValue(value_0.ageMin).concat(_descriptor_2.toValue(value_0.hasAgeMax).concat(_descriptor_5.toValue(value_0.ageMax).concat(_descriptor_2.toValue(value_0.hasLandMax).concat(_descriptor_6.toValue(value_0.landMax))))))))))))))))))))));
  }
}

const _descriptor_7 = new _SchemeRule_0();

class _Profile_0 {
  alignment() {
    return _descriptor_5.alignment().concat(_descriptor_3.alignment().concat(_descriptor_4.alignment().concat(_descriptor_6.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment().concat(_descriptor_2.alignment()))))))))))))));
  }
  fromValue(value_0) {
    return {
      age: _descriptor_5.fromValue(value_0),
      income: _descriptor_3.fromValue(value_0),
      percentage: _descriptor_4.fromValue(value_0),
      landholdingHectares: _descriptor_6.fromValue(value_0),
      isFarmer: _descriptor_2.fromValue(value_0),
      isStudent: _descriptor_2.fromValue(value_0),
      isWoman: _descriptor_2.fromValue(value_0),
      isWorker: _descriptor_2.fromValue(value_0),
      isMinority: _descriptor_2.fromValue(value_0),
      isST: _descriptor_2.fromValue(value_0),
      isSC: _descriptor_2.fromValue(value_0),
      isOBC: _descriptor_2.fromValue(value_0),
      isEntrepreneur: _descriptor_2.fromValue(value_0),
      parentExServiceman: _descriptor_2.fromValue(value_0),
      isFirstOrSecondChild: _descriptor_2.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_5.toValue(value_0.age).concat(_descriptor_3.toValue(value_0.income).concat(_descriptor_4.toValue(value_0.percentage).concat(_descriptor_6.toValue(value_0.landholdingHectares).concat(_descriptor_2.toValue(value_0.isFarmer).concat(_descriptor_2.toValue(value_0.isStudent).concat(_descriptor_2.toValue(value_0.isWoman).concat(_descriptor_2.toValue(value_0.isWorker).concat(_descriptor_2.toValue(value_0.isMinority).concat(_descriptor_2.toValue(value_0.isST).concat(_descriptor_2.toValue(value_0.isSC).concat(_descriptor_2.toValue(value_0.isOBC).concat(_descriptor_2.toValue(value_0.isEntrepreneur).concat(_descriptor_2.toValue(value_0.parentExServiceman).concat(_descriptor_2.toValue(value_0.isFirstOrSecondChild)))))))))))))));
  }
}

const _descriptor_8 = new _Profile_0();

const _descriptor_9 = new __compactRuntime.CompactTypeVector(2, _descriptor_0);

const _descriptor_10 = new __compactRuntime.CompactTypeVector(32, _descriptor_2);

const _descriptor_11 = new __compactRuntime.CompactTypeUnsignedInteger(18446744073709551615n, 8);

class _Either_0 {
  alignment() {
    return _descriptor_2.alignment().concat(_descriptor_0.alignment().concat(_descriptor_0.alignment()));
  }
  fromValue(value_0) {
    return {
      is_left: _descriptor_2.fromValue(value_0),
      left: _descriptor_0.fromValue(value_0),
      right: _descriptor_0.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_2.toValue(value_0.is_left).concat(_descriptor_0.toValue(value_0.left).concat(_descriptor_0.toValue(value_0.right)));
  }
}

const _descriptor_12 = new _Either_0();

const _descriptor_13 = new __compactRuntime.CompactTypeUnsignedInteger(340282366920938463463374607431768211455n, 16);

class _ContractAddress_0 {
  alignment() {
    return _descriptor_0.alignment();
  }
  fromValue(value_0) {
    return {
      bytes: _descriptor_0.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_0.toValue(value_0.bytes);
  }
}

const _descriptor_14 = new _ContractAddress_0();

const _descriptor_15 = new __compactRuntime.CompactTypeUnsignedInteger(255n, 1);

const _descriptor_16 = new __compactRuntime.CompactTypeUnsignedInteger(4294967295n, 4);

export class Contract {
  witnesses;
  constructor(...args_0) {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`Contract constructor: expected 1 argument, received ${args_0.length}`);
    }
    const witnesses_0 = args_0[0];
    if (typeof(witnesses_0) !== 'object') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor is not an object');
    }
    if (typeof(witnesses_0.getProfile) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named getProfile');
    }
    if (typeof(witnesses_0.getProfileNonce) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named getProfileNonce');
    }
    if (typeof(witnesses_0.userSecret) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named userSecret');
    }
    this.witnesses = witnesses_0;
    this.circuits = {
      evaluateEligibility: async (...args_1) => {
        if (args_1.length !== 1) {
          throw new __compactRuntime.CompactError(`evaluateEligibility: expected 1 argument (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.callContext.currentQueryContext != undefined)) {
          __compactRuntime.typeError('evaluateEligibility',
                                     'argument 1 (as invoked from Typescript)',
                                     'onetapgov-eligibility.compact line 839 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        const context = __compactRuntime.copyCircuitContext(contextOrig_0);
        const partialProofData = {
          input: { value: [], alignment: [] },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = await this._evaluateEligibility_0(context,
                                                           partialProofData);
        partialProofData.output = { value: [], alignment: [] };
        __compactRuntime.finalizeCallProofData(context, partialProofData);
        return { result: result_0, context: context, gasCost: context.callContext.currentGasCost };
      }
    };
    this.impureCircuits = {
      evaluateEligibility: this.circuits.evaluateEligibility
    };
    this.provableCircuits = {
      evaluateEligibility: this.circuits.evaluateEligibility
    };
  }
  async initialState(...args_0) {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 1 argument (as invoked from Typescript), received ${args_0.length}`);
    }
    const constructorContext_0 = args_0[0];
    if (typeof(constructorContext_0) !== 'object') {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'constructorContext' in argument 1 (as invoked from Typescript) to be an object`);
    }
    if (!('initialPrivateState' in constructorContext_0)) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialPrivateState' in argument 1 (as invoked from Typescript)`);
    }
    if (!('initialZswapLocalState' in constructorContext_0)) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialZswapLocalState' in argument 1 (as invoked from Typescript)`);
    }
    if (typeof(constructorContext_0.initialZswapLocalState) !== 'object') {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialZswapLocalState' in argument 1 (as invoked from Typescript) to be an object`);
    }
    const state_0 = new __compactRuntime.ContractState();
    let stateValue_0 = __compactRuntime.StateValue.newArray();
    stateValue_0 = stateValue_0.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_0 = stateValue_0.arrayPush(__compactRuntime.StateValue.newNull());
    state_0.data = new __compactRuntime.ChargedState(stateValue_0);
    state_0.setOperation('evaluateEligibility', new __compactRuntime.ContractOperation());
    const context = __compactRuntime.createCircuitContext('constructor', __compactRuntime.dummyContractAddress(), constructorContext_0.initialZswapLocalState.coinPublicKey, state_0.data, constructorContext_0.initialPrivateState);
    const partialProofData = {
      input: { value: [], alignment: [] },
      output: undefined,
      publicTranscript: [],
      privateTranscriptOutputs: []
    };
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_15.toValue(0n),
                                                                                              alignment: _descriptor_15.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newMap(
                                                          new __compactRuntime.StateMap()
                                                        ).encode() } },
                                       { ins: { cached: false, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_15.toValue(1n),
                                                                                              alignment: _descriptor_15.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newMap(
                                                          new __compactRuntime.StateMap()
                                                        ).encode() } },
                                       { ins: { cached: false, n: 1 } }]);
    const r0_0 = { enabled: true,
                   requireFarmer: true,
                   requireStudent: false,
                   requireWoman: false,
                   requireWorker: false,
                   requireMinority: false,
                   requireST: false,
                   requireSC: false,
                   requireOBC: false,
                   requireEntrepreneur: false,
                   requireParentExServiceman: false,
                   requireFirstOrSecondChild: false,
                   hasMaxIncome: false,
                   maxIncome: 0n,
                   hasMinPercentage: false,
                   minPercentage: 0n,
                   hasAgeMin: false,
                   ageMin: 0n,
                   hasAgeMax: false,
                   ageMax: 0n,
                   hasLandMax: false,
                   landMax: 0n };
    const r1_0 = { enabled: true,
                   requireFarmer: true,
                   requireStudent: false,
                   requireWoman: false,
                   requireWorker: false,
                   requireMinority: false,
                   requireST: false,
                   requireSC: false,
                   requireOBC: false,
                   requireEntrepreneur: false,
                   requireParentExServiceman: false,
                   requireFirstOrSecondChild: false,
                   hasMaxIncome: false,
                   maxIncome: 0n,
                   hasMinPercentage: false,
                   minPercentage: 0n,
                   hasAgeMin: false,
                   ageMin: 0n,
                   hasAgeMax: false,
                   ageMax: 0n,
                   hasLandMax: false,
                   landMax: 0n };
    const r2_0 = { enabled: true,
                   requireFarmer: true,
                   requireStudent: false,
                   requireWoman: false,
                   requireWorker: false,
                   requireMinority: false,
                   requireST: false,
                   requireSC: false,
                   requireOBC: false,
                   requireEntrepreneur: false,
                   requireParentExServiceman: false,
                   requireFirstOrSecondChild: false,
                   hasMaxIncome: false,
                   maxIncome: 0n,
                   hasMinPercentage: false,
                   minPercentage: 0n,
                   hasAgeMin: false,
                   ageMin: 0n,
                   hasAgeMax: false,
                   ageMax: 0n,
                   hasLandMax: false,
                   landMax: 0n };
    const r3_0 = { enabled: true,
                   requireFarmer: true,
                   requireStudent: false,
                   requireWoman: false,
                   requireWorker: false,
                   requireMinority: false,
                   requireST: false,
                   requireSC: false,
                   requireOBC: false,
                   requireEntrepreneur: false,
                   requireParentExServiceman: false,
                   requireFirstOrSecondChild: false,
                   hasMaxIncome: false,
                   maxIncome: 0n,
                   hasMinPercentage: false,
                   minPercentage: 0n,
                   hasAgeMin: false,
                   ageMin: 0n,
                   hasAgeMax: false,
                   ageMax: 0n,
                   hasLandMax: false,
                   landMax: 0n };
    const r4_0 = { enabled: true,
                   requireFarmer: true,
                   requireStudent: false,
                   requireWoman: false,
                   requireWorker: false,
                   requireMinority: false,
                   requireST: false,
                   requireSC: false,
                   requireOBC: false,
                   requireEntrepreneur: false,
                   requireParentExServiceman: false,
                   requireFirstOrSecondChild: false,
                   hasMaxIncome: false,
                   maxIncome: 0n,
                   hasMinPercentage: false,
                   minPercentage: 0n,
                   hasAgeMin: false,
                   ageMin: 0n,
                   hasAgeMax: false,
                   ageMax: 0n,
                   hasLandMax: false,
                   landMax: 0n };
    const r5_0 = { enabled: true,
                   requireFarmer: true,
                   requireStudent: false,
                   requireWoman: false,
                   requireWorker: false,
                   requireMinority: false,
                   requireST: false,
                   requireSC: false,
                   requireOBC: false,
                   requireEntrepreneur: false,
                   requireParentExServiceman: false,
                   requireFirstOrSecondChild: false,
                   hasMaxIncome: false,
                   maxIncome: 0n,
                   hasMinPercentage: false,
                   minPercentage: 0n,
                   hasAgeMin: true,
                   ageMin: 18n,
                   hasAgeMax: true,
                   ageMax: 40n,
                   hasLandMax: true,
                   landMax: 2n };
    const r6_0 = { enabled: true,
                   requireFarmer: true,
                   requireStudent: false,
                   requireWoman: false,
                   requireWorker: false,
                   requireMinority: false,
                   requireST: false,
                   requireSC: false,
                   requireOBC: false,
                   requireEntrepreneur: false,
                   requireParentExServiceman: false,
                   requireFirstOrSecondChild: false,
                   hasMaxIncome: false,
                   maxIncome: 0n,
                   hasMinPercentage: false,
                   minPercentage: 0n,
                   hasAgeMin: false,
                   ageMin: 0n,
                   hasAgeMax: false,
                   ageMax: 0n,
                   hasLandMax: false,
                   landMax: 0n };
    const r7_0 = { enabled: true,
                   requireFarmer: true,
                   requireStudent: false,
                   requireWoman: false,
                   requireWorker: false,
                   requireMinority: false,
                   requireST: false,
                   requireSC: false,
                   requireOBC: false,
                   requireEntrepreneur: false,
                   requireParentExServiceman: false,
                   requireFirstOrSecondChild: false,
                   hasMaxIncome: false,
                   maxIncome: 0n,
                   hasMinPercentage: false,
                   minPercentage: 0n,
                   hasAgeMin: false,
                   ageMin: 0n,
                   hasAgeMax: false,
                   ageMax: 0n,
                   hasLandMax: false,
                   landMax: 0n };
    const r8_0 = { enabled: true,
                   requireFarmer: true,
                   requireStudent: false,
                   requireWoman: false,
                   requireWorker: false,
                   requireMinority: false,
                   requireST: false,
                   requireSC: false,
                   requireOBC: false,
                   requireEntrepreneur: false,
                   requireParentExServiceman: false,
                   requireFirstOrSecondChild: false,
                   hasMaxIncome: false,
                   maxIncome: 0n,
                   hasMinPercentage: false,
                   minPercentage: 0n,
                   hasAgeMin: false,
                   ageMin: 0n,
                   hasAgeMax: false,
                   ageMax: 0n,
                   hasLandMax: false,
                   landMax: 0n };
    const r9_0 = { enabled: true,
                   requireFarmer: true,
                   requireStudent: false,
                   requireWoman: false,
                   requireWorker: false,
                   requireMinority: false,
                   requireST: false,
                   requireSC: false,
                   requireOBC: false,
                   requireEntrepreneur: false,
                   requireParentExServiceman: false,
                   requireFirstOrSecondChild: false,
                   hasMaxIncome: false,
                   maxIncome: 0n,
                   hasMinPercentage: false,
                   minPercentage: 0n,
                   hasAgeMin: false,
                   ageMin: 0n,
                   hasAgeMax: false,
                   ageMax: 0n,
                   hasLandMax: false,
                   landMax: 0n };
    const r10_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: true,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: true,
                    maxIncome: 250000n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r11_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: true,
                    requireWoman: true,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: true,
                    maxIncome: 800000n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r12_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: true,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: true,
                    minPercentage: 80n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r13_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: true,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: true,
                    minPercentage: 85n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r14_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: true,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: true,
                    maxIncome: 600000n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r15_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: true,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: true,
                    maxIncome: 350000n,
                    hasMinPercentage: true,
                    minPercentage: 55n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r16_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: true,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: true,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: true,
                    maxIncome: 250000n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r17_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: true,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: true,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: true,
                    maxIncome: 200000n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r18_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: true,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: true,
                    maxIncome: 800000n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r19_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: true,
                    requireWoman: true,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r20_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: true,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r21_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: true,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: true,
                    maxIncome: 800000n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r22_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: true,
                    requireWorker: true,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r23_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: true,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r24_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: true,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: true,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r25_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: true,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r26_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: true,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: true,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r27_0 = { enabled: true,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: true,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r28_0 = { enabled: false,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r29_0 = { enabled: false,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r30_0 = { enabled: false,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const r31_0 = { enabled: false,
                    requireFarmer: false,
                    requireStudent: false,
                    requireWoman: false,
                    requireWorker: false,
                    requireMinority: false,
                    requireST: false,
                    requireSC: false,
                    requireOBC: false,
                    requireEntrepreneur: false,
                    requireParentExServiceman: false,
                    requireFirstOrSecondChild: false,
                    hasMaxIncome: false,
                    maxIncome: 0n,
                    hasMinPercentage: false,
                    minPercentage: 0n,
                    hasAgeMin: false,
                    ageMin: 0n,
                    hasAgeMax: false,
                    ageMax: 0n,
                    hasLandMax: false,
                    landMax: 0n };
    const tmp_0 = 0n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_0),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r0_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_1 = 1n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_1),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r1_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_2 = 2n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_2),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r2_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_3 = 3n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_3),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r3_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_4 = 4n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_4),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r4_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_5 = 5n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_5),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r5_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_6 = 6n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_6),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r6_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_7 = 7n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_7),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r7_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_8 = 8n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_8),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r8_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_9 = 9n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_9),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r9_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_10 = 10n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_10),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r10_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_11 = 11n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_11),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r11_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_12 = 12n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_12),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r12_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_13 = 13n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_13),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r13_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_14 = 14n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_14),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r14_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_15 = 15n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_15),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r15_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_16 = 16n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_16),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r16_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_17 = 17n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_17),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r17_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_18 = 18n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_18),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r18_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_19 = 19n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_19),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r19_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_20 = 20n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_20),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r20_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_21 = 21n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_21),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r21_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_22 = 22n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_22),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r22_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_23 = 23n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_23),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r23_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_24 = 24n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_24),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r24_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_25 = 25n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_25),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r25_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_26 = 26n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_26),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r26_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_27 = 27n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_27),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r27_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_28 = 28n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_28),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r28_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_29 = 29n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_29),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r29_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_30 = 30n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_30),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r30_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_31 = 31n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(0n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(tmp_31),
                                                                                              alignment: _descriptor_1.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(r31_0),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    state_0.data = new __compactRuntime.ChargedState(context.callContext.currentQueryContext.state.state);
    return {
      currentContractState: state_0,
      currentPrivateState: context.callContext.currentPrivateState,
      currentZswapLocalState: context.callContext.currentZswapLocalState
    }
  }
  _persistentHash_0(value_0) {
    const result_0 = __compactRuntime.persistentHash(_descriptor_9, value_0);
    return result_0;
  }
  _persistentCommit_0(value_0, rand_0) {
    const result_0 = __compactRuntime.persistentCommit(_descriptor_10,
                                                       value_0,
                                                       rand_0);
    return result_0;
  }
  _getProfile_0(context, partialProofData) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.getProfile(witnessContext_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(typeof(result_0) === 'object' && typeof(result_0.age) === 'bigint' && result_0.age >= 0n && result_0.age <= 119n && typeof(result_0.income) === 'bigint' && result_0.income >= 0n && result_0.income <= 999999999n && typeof(result_0.percentage) === 'bigint' && result_0.percentage >= 0n && result_0.percentage <= 99n && typeof(result_0.landholdingHectares) === 'bigint' && result_0.landholdingHectares >= 0n && result_0.landholdingHectares <= 9999n && typeof(result_0.isFarmer) === 'boolean' && typeof(result_0.isStudent) === 'boolean' && typeof(result_0.isWoman) === 'boolean' && typeof(result_0.isWorker) === 'boolean' && typeof(result_0.isMinority) === 'boolean' && typeof(result_0.isST) === 'boolean' && typeof(result_0.isSC) === 'boolean' && typeof(result_0.isOBC) === 'boolean' && typeof(result_0.isEntrepreneur) === 'boolean' && typeof(result_0.parentExServiceman) === 'boolean' && typeof(result_0.isFirstOrSecondChild) === 'boolean')) {
      __compactRuntime.typeError('getProfile',
                                 'return value',
                                 'onetapgov-eligibility.compact line 51 char 1',
                                 'struct Profile<age: Uint<0..120>, income: Uint<0..1000000000>, percentage: Uint<0..100>, landholdingHectares: Uint<0..10000>, isFarmer: Boolean, isStudent: Boolean, isWoman: Boolean, isWorker: Boolean, isMinority: Boolean, isST: Boolean, isSC: Boolean, isOBC: Boolean, isEntrepreneur: Boolean, parentExServiceman: Boolean, isFirstOrSecondChild: Boolean>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_8.toValue(result_0),
      alignment: _descriptor_8.alignment()
    });
    return result_0;
  }
  _getProfileNonce_0(context, partialProofData) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.getProfileNonce(witnessContext_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(result_0.buffer instanceof ArrayBuffer && result_0.BYTES_PER_ELEMENT === 1 && result_0.length === 32)) {
      __compactRuntime.typeError('getProfileNonce',
                                 'return value',
                                 'onetapgov-eligibility.compact line 52 char 1',
                                 'Bytes<32>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_0.toValue(result_0),
      alignment: _descriptor_0.alignment()
    });
    return result_0;
  }
  _userSecret_0(context, partialProofData) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.callContext.currentQueryContext.state), context.callContext.currentPrivateState, context.callContext.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.userSecret(witnessContext_0);
    context.callContext.currentPrivateState = nextPrivateState_0;
    if (!(result_0.buffer instanceof ArrayBuffer && result_0.BYTES_PER_ELEMENT === 1 && result_0.length === 32)) {
      __compactRuntime.typeError('userSecret',
                                 'return value',
                                 'onetapgov-eligibility.compact line 53 char 1',
                                 'Bytes<32>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_0.toValue(result_0),
      alignment: _descriptor_0.alignment()
    });
    return result_0;
  }
  _schemeMatches_0(rule_0, p_0) {
    if (!rule_0.enabled) {
      return false;
    } else {
      if (rule_0.requireFarmer && !p_0.isFarmer) {
        return false;
      } else {
        if (rule_0.requireStudent && !p_0.isStudent) {
          return false;
        } else {
          if (rule_0.requireWoman && !p_0.isWoman) {
            return false;
          } else {
            if (rule_0.requireWorker && !p_0.isWorker) {
              return false;
            } else {
              if (rule_0.requireMinority && !p_0.isMinority) {
                return false;
              } else {
                if (rule_0.requireST && !p_0.isST) {
                  return false;
                } else {
                  if (rule_0.requireSC && !p_0.isSC) {
                    return false;
                  } else {
                    if (rule_0.requireOBC && !p_0.isOBC) {
                      return false;
                    } else {
                      if (rule_0.requireEntrepreneur && !p_0.isEntrepreneur) {
                        return false;
                      } else {
                        if (rule_0.requireParentExServiceman
                            &&
                            !p_0.parentExServiceman)
                        {
                          return false;
                        } else {
                          if (rule_0.requireFirstOrSecondChild
                              &&
                              !p_0.isFirstOrSecondChild)
                          {
                            return false;
                          } else {
                            let t_0;
                            if (rule_0.hasMaxIncome
                                &&
                                (t_0 = p_0.income, t_0 > rule_0.maxIncome))
                            {
                              return false;
                            } else {
                              let t_1;
                              if (rule_0.hasMinPercentage
                                  &&
                                  (t_1 = p_0.percentage,
                                   t_1 < rule_0.minPercentage))
                              {
                                return false;
                              } else {
                                let t_2;
                                if (rule_0.hasAgeMin
                                    &&
                                    (t_2 = p_0.age, t_2 < rule_0.ageMin))
                                {
                                  return false;
                                } else {
                                  let t_3;
                                  if (rule_0.hasAgeMax
                                      &&
                                      (t_3 = p_0.age, t_3 > rule_0.ageMax))
                                  {
                                    return false;
                                  } else {
                                    let t_4;
                                    if (rule_0.hasLandMax
                                        &&
                                        (t_4 = p_0.landholdingHectares,
                                         t_4 > rule_0.landMax))
                                    {
                                      return false;
                                    } else {
                                      return true;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  async _evaluateEligibility_0(context, partialProofData) {
    const p_0 = this._getProfile_0(context, partialProofData);
    const nonce_0 = this._getProfileNonce_0(context, partialProofData);
    const sk_0 = this._userSecret_0(context, partialProofData);
    const pk_0 = this._persistentHash_0([new Uint8Array([111, 110, 101, 116, 97, 112, 103, 111, 118, 58, 117, 115, 101, 114, 58, 112, 107, 58, 118, 49, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
                                         sk_0]);
    let tmp_0;
    const r0_0 = (tmp_0 = 0n,
                  _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_15.toValue(0n),
                                                                                                        alignment: _descriptor_15.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_1.toValue(tmp_0),
                                                                                                        alignment: _descriptor_1.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value));
    let tmp_1;
    const r1_0 = (tmp_1 = 1n,
                  _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_15.toValue(0n),
                                                                                                        alignment: _descriptor_15.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_1.toValue(tmp_1),
                                                                                                        alignment: _descriptor_1.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value));
    let tmp_2;
    const r2_0 = (tmp_2 = 2n,
                  _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_15.toValue(0n),
                                                                                                        alignment: _descriptor_15.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_1.toValue(tmp_2),
                                                                                                        alignment: _descriptor_1.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value));
    let tmp_3;
    const r3_0 = (tmp_3 = 3n,
                  _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_15.toValue(0n),
                                                                                                        alignment: _descriptor_15.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_1.toValue(tmp_3),
                                                                                                        alignment: _descriptor_1.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value));
    let tmp_4;
    const r4_0 = (tmp_4 = 4n,
                  _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_15.toValue(0n),
                                                                                                        alignment: _descriptor_15.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_1.toValue(tmp_4),
                                                                                                        alignment: _descriptor_1.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value));
    let tmp_5;
    const r5_0 = (tmp_5 = 5n,
                  _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_15.toValue(0n),
                                                                                                        alignment: _descriptor_15.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_1.toValue(tmp_5),
                                                                                                        alignment: _descriptor_1.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value));
    let tmp_6;
    const r6_0 = (tmp_6 = 6n,
                  _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_15.toValue(0n),
                                                                                                        alignment: _descriptor_15.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_1.toValue(tmp_6),
                                                                                                        alignment: _descriptor_1.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value));
    let tmp_7;
    const r7_0 = (tmp_7 = 7n,
                  _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_15.toValue(0n),
                                                                                                        alignment: _descriptor_15.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_1.toValue(tmp_7),
                                                                                                        alignment: _descriptor_1.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value));
    let tmp_8;
    const r8_0 = (tmp_8 = 8n,
                  _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_15.toValue(0n),
                                                                                                        alignment: _descriptor_15.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_1.toValue(tmp_8),
                                                                                                        alignment: _descriptor_1.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value));
    let tmp_9;
    const r9_0 = (tmp_9 = 9n,
                  _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_15.toValue(0n),
                                                                                                        alignment: _descriptor_15.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_1.toValue(tmp_9),
                                                                                                        alignment: _descriptor_1.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value));
    let tmp_10;
    const r10_0 = (tmp_10 = 10n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_10),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_11;
    const r11_0 = (tmp_11 = 11n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_11),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_12;
    const r12_0 = (tmp_12 = 12n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_12),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_13;
    const r13_0 = (tmp_13 = 13n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_13),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_14;
    const r14_0 = (tmp_14 = 14n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_14),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_15;
    const r15_0 = (tmp_15 = 15n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_15),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_16;
    const r16_0 = (tmp_16 = 16n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_16),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_17;
    const r17_0 = (tmp_17 = 17n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_17),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_18;
    const r18_0 = (tmp_18 = 18n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_18),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_19;
    const r19_0 = (tmp_19 = 19n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_19),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_20;
    const r20_0 = (tmp_20 = 20n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_20),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_21;
    const r21_0 = (tmp_21 = 21n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_21),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_22;
    const r22_0 = (tmp_22 = 22n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_22),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_23;
    const r23_0 = (tmp_23 = 23n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_23),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_24;
    const r24_0 = (tmp_24 = 24n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_24),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_25;
    const r25_0 = (tmp_25 = 25n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_25),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_26;
    const r26_0 = (tmp_26 = 26n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_26),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_27;
    const r27_0 = (tmp_27 = 27n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_27),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_28;
    const r28_0 = (tmp_28 = 28n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_28),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_29;
    const r29_0 = (tmp_29 = 29n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_29),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_30;
    const r30_0 = (tmp_30 = 30n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_30),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    let tmp_31;
    const r31_0 = (tmp_31 = 31n,
                   _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                             partialProofData,
                                                                             [
                                                                              { dup: { n: 0 } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_15.toValue(0n),
                                                                                                         alignment: _descriptor_15.alignment() } }] } },
                                                                              { idx: { cached: false,
                                                                                       pushPath: false,
                                                                                       path: [
                                                                                              { tag: 'value',
                                                                                                value: { value: _descriptor_1.toValue(tmp_31),
                                                                                                         alignment: _descriptor_1.alignment() } }] } },
                                                                              { popeq: { cached: false,
                                                                                         result: undefined } }]).value));
    const bits_0 = [this._schemeMatches_0(r0_0, p_0),
                    this._schemeMatches_0(r1_0, p_0),
                    this._schemeMatches_0(r2_0, p_0),
                    this._schemeMatches_0(r3_0, p_0),
                    this._schemeMatches_0(r4_0, p_0),
                    this._schemeMatches_0(r5_0, p_0),
                    this._schemeMatches_0(r6_0, p_0),
                    this._schemeMatches_0(r7_0, p_0),
                    this._schemeMatches_0(r8_0, p_0),
                    this._schemeMatches_0(r9_0, p_0),
                    this._schemeMatches_0(r10_0, p_0),
                    this._schemeMatches_0(r11_0, p_0),
                    this._schemeMatches_0(r12_0, p_0),
                    this._schemeMatches_0(r13_0, p_0),
                    this._schemeMatches_0(r14_0, p_0),
                    this._schemeMatches_0(r15_0, p_0),
                    this._schemeMatches_0(r16_0, p_0),
                    this._schemeMatches_0(r17_0, p_0),
                    this._schemeMatches_0(r18_0, p_0),
                    this._schemeMatches_0(r19_0, p_0),
                    this._schemeMatches_0(r20_0, p_0),
                    this._schemeMatches_0(r21_0, p_0),
                    this._schemeMatches_0(r22_0, p_0),
                    this._schemeMatches_0(r23_0, p_0),
                    this._schemeMatches_0(r24_0, p_0),
                    this._schemeMatches_0(r25_0, p_0),
                    this._schemeMatches_0(r26_0, p_0),
                    this._schemeMatches_0(r27_0, p_0),
                    this._schemeMatches_0(r28_0, p_0),
                    this._schemeMatches_0(r29_0, p_0),
                    this._schemeMatches_0(r30_0, p_0),
                    this._schemeMatches_0(r31_0, p_0)];
    const commitment_0 = this._persistentCommit_0(bits_0, nonce_0);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_15.toValue(1n),
                                                                  alignment: _descriptor_15.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(pk_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(commitment_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    return [];
  }
}
export function ledger(stateOrChargedState) {
  const state = stateOrChargedState instanceof __compactRuntime.StateValue ? stateOrChargedState : stateOrChargedState.state;
  const chargedState = stateOrChargedState instanceof __compactRuntime.StateValue ? new __compactRuntime.ChargedState(stateOrChargedState) : stateOrChargedState;
  const context = {
    callContext: { currentQueryContext: new __compactRuntime.QueryContext(chargedState, __compactRuntime.dummyContractAddress()), currentGasCost: __compactRuntime.emptyRunningCost() },
    costModel: __compactRuntime.CostModel.initialCostModel()
  };
  const partialProofData = {
    input: { value: [], alignment: [] },
    output: undefined,
    publicTranscript: [],
    privateTranscriptOutputs: []
  };
  return {
    schemeRules: {
      isEmpty(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`isEmpty: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_2.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_15.toValue(0n),
                                                                                                     alignment: _descriptor_15.alignment() } }] } },
                                                                          'size',
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_11.toValue(0n),
                                                                                                                                 alignment: _descriptor_11.alignment() }).encode() } },
                                                                          'eq',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      size(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`size: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_11.fromValue(__compactRuntime.queryLedgerState(context,
                                                                          partialProofData,
                                                                          [
                                                                           { dup: { n: 0 } },
                                                                           { idx: { cached: false,
                                                                                    pushPath: false,
                                                                                    path: [
                                                                                           { tag: 'value',
                                                                                             value: { value: _descriptor_15.toValue(0n),
                                                                                                      alignment: _descriptor_15.alignment() } }] } },
                                                                           'size',
                                                                           { popeq: { cached: true,
                                                                                      result: undefined } }]).value);
      },
      member(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`member: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(typeof(key_0) === 'bigint' && key_0 >= 0n && key_0 <= 65535n)) {
          __compactRuntime.typeError('member',
                                     'argument 1',
                                     'onetapgov-eligibility.compact line 48 char 1',
                                     'Uint<0..65536>',
                                     key_0)
        }
        return _descriptor_2.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_15.toValue(0n),
                                                                                                     alignment: _descriptor_15.alignment() } }] } },
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_1.toValue(key_0),
                                                                                                                                 alignment: _descriptor_1.alignment() }).encode() } },
                                                                          'member',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      lookup(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`lookup: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(typeof(key_0) === 'bigint' && key_0 >= 0n && key_0 <= 65535n)) {
          __compactRuntime.typeError('lookup',
                                     'argument 1',
                                     'onetapgov-eligibility.compact line 48 char 1',
                                     'Uint<0..65536>',
                                     key_0)
        }
        return _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_15.toValue(0n),
                                                                                                     alignment: _descriptor_15.alignment() } }] } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_1.toValue(key_0),
                                                                                                     alignment: _descriptor_1.alignment() } }] } },
                                                                          { popeq: { cached: false,
                                                                                     result: undefined } }]).value);
      },
      [Symbol.iterator](...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`iter: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[0];
        return self_0.asMap().keys().map(  (key) => {    const value = self_0.asMap().get(key).asCell();    return [      _descriptor_1.fromValue(key.value),      _descriptor_7.fromValue(value.value)    ];  })[Symbol.iterator]();
      }
    },
    matchCommitments: {
      isEmpty(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`isEmpty: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_2.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_15.toValue(1n),
                                                                                                     alignment: _descriptor_15.alignment() } }] } },
                                                                          'size',
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_11.toValue(0n),
                                                                                                                                 alignment: _descriptor_11.alignment() }).encode() } },
                                                                          'eq',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      size(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`size: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_11.fromValue(__compactRuntime.queryLedgerState(context,
                                                                          partialProofData,
                                                                          [
                                                                           { dup: { n: 0 } },
                                                                           { idx: { cached: false,
                                                                                    pushPath: false,
                                                                                    path: [
                                                                                           { tag: 'value',
                                                                                             value: { value: _descriptor_15.toValue(1n),
                                                                                                      alignment: _descriptor_15.alignment() } }] } },
                                                                           'size',
                                                                           { popeq: { cached: true,
                                                                                      result: undefined } }]).value);
      },
      member(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`member: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(key_0.buffer instanceof ArrayBuffer && key_0.BYTES_PER_ELEMENT === 1 && key_0.length === 32)) {
          __compactRuntime.typeError('member',
                                     'argument 1',
                                     'onetapgov-eligibility.compact line 49 char 1',
                                     'Bytes<32>',
                                     key_0)
        }
        return _descriptor_2.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_15.toValue(1n),
                                                                                                     alignment: _descriptor_15.alignment() } }] } },
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(key_0),
                                                                                                                                 alignment: _descriptor_0.alignment() }).encode() } },
                                                                          'member',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      lookup(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`lookup: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(key_0.buffer instanceof ArrayBuffer && key_0.BYTES_PER_ELEMENT === 1 && key_0.length === 32)) {
          __compactRuntime.typeError('lookup',
                                     'argument 1',
                                     'onetapgov-eligibility.compact line 49 char 1',
                                     'Bytes<32>',
                                     key_0)
        }
        return _descriptor_0.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_15.toValue(1n),
                                                                                                     alignment: _descriptor_15.alignment() } }] } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_0.toValue(key_0),
                                                                                                     alignment: _descriptor_0.alignment() } }] } },
                                                                          { popeq: { cached: false,
                                                                                     result: undefined } }]).value);
      },
      [Symbol.iterator](...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`iter: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[1];
        return self_0.asMap().keys().map(  (key) => {    const value = self_0.asMap().get(key).asCell();    return [      _descriptor_0.fromValue(key.value),      _descriptor_0.fromValue(value.value)    ];  })[Symbol.iterator]();
      }
    }
  };
}
const _emptyContext = {
  callContext: { currentQueryContext: new __compactRuntime.QueryContext(new __compactRuntime.ContractState().data, __compactRuntime.dummyContractAddress()), currentGasCost: __compactRuntime.emptyRunningCost() }
};
const _dummyContract = new Contract({
  getProfile: (...args) => undefined,
  getProfileNonce: (...args) => undefined,
  userSecret: (...args) => undefined
});
export const pureCircuits = {};
export const contractReferenceLocations =
  { tag: 'publicLedgerArray', indices: { } };
export const expectedVk = {
  'evaluateEligibility': '804517758bc0cc84294691e7aa3655177c42033777b60741b39f8255f47f141a',
};

//# sourceMappingURL=index.js.map
