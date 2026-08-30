/**
 * Midnight Network contract helper for OneTapGOV eligibility.
 *
 * Connects to the 1AM wallet, creates a session with providers,
 * deploys the eligibility contract (if needed), and exposes
 * evaluateEligibility() which runs the ZK circuit on-chain.
 *
 * The contract stores a commitment to the 32-bit eligibility vector.
 * The JS bitmask is still used for display — the on-chain call
 * produces the privacy-preserving proof/commitment.
 */

import { setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import { FetchZkConfigProvider } from '@midnight-ntwrk/midnight-js-fetch-zk-config-provider';
import { indexerPublicDataProvider } from '@midnight-ntwrk/midnight-js-indexer-public-data-provider';
import {
  createUnprovenDeployTx,
  createUnprovenCallTx,
  submitTxAsync,
} from '@midnight-ntwrk/midnight-js-contracts';
import { sampleSigningKey } from '@midnight-ntwrk/compact-runtime';
// SDK types are too narrow for 1AM wallet API — use any at call sites

// ---------------------------------------------------------------------------
// Hex helpers
// ---------------------------------------------------------------------------

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

function fromHex(hex: string): Uint8Array {
  const normalized = hex.startsWith('0x') ? hex.slice(2) : hex;
  if (normalized.length % 2 !== 0) throw new Error('Invalid hex string');
  const bytes = new Uint8Array(normalized.length / 2);
  for (let i = 0; i < normalized.length; i += 2) {
    bytes[i / 2] = parseInt(normalized.slice(i, i + 2), 16);
  }
  return bytes;
}

// ---------------------------------------------------------------------------
// Session type
// ---------------------------------------------------------------------------

export type MidnightSession = {
  api: any;
  config: any;
  providers: {
    privateStateProvider: any;
    publicDataProvider: any;
    zkConfigProvider: FetchZkConfigProvider<any>;
    proofProvider: { proveTx: (unprovenTx: any, config: any) => Promise<any> };
    walletProvider: any;
    midnightProvider: any;
  };
  unshieldedAddress: string;
};

// ---------------------------------------------------------------------------
// Private state provider (in-memory)
// ---------------------------------------------------------------------------

function createPrivateStateProvider() {
  let scope = '';
  const stateStore = new Map<string, unknown>();
  const signingKeyStore = new Map<string, unknown>();
  const key = (id: string) => `${scope}:${id}`;

  return {
    setContractAddress(address: string) { scope = address; },
    async set(id: string, state: unknown) { stateStore.set(key(id), state); },
    async get(id: string) { return stateStore.get(key(id)) ?? null; },
    async remove(id: string) { stateStore.delete(key(id)); },
    async clear() { stateStore.clear(); },
    async setSigningKey(addr: string, k: unknown) { signingKeyStore.set(addr, k); },
    async getSigningKey(addr: string) { return signingKeyStore.get(addr) ?? null; },
    async removeSigningKey(addr: string) { signingKeyStore.delete(addr); },
    async clearSigningKeys() { signingKeyStore.clear(); },
    async exportPrivateStates(): Promise<never> { throw new Error('Not implemented'); },
    async importPrivateStates(): Promise<never> { throw new Error('Not implemented'); },
    async exportSigningKeys(): Promise<never> { throw new Error('Not implemented'); },
    async importSigningKeys(): Promise<never> { throw new Error('Not implemented'); },
  };
}

// ---------------------------------------------------------------------------
// Patched public data provider (fixes preprod GraphQL bug)
// ---------------------------------------------------------------------------

function createPatchedPublicDataProvider(queryUrl: string, subscriptionUrl: string) {
  const base = indexerPublicDataProvider(queryUrl, subscriptionUrl);

  async function queryLatest(query: string, address: string) {
    const res = await fetch(queryUrl, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ query, variables: { address } }),
    });
    if (!res.ok) throw new Error(`Indexer HTTP error: ${res.status}`);
    const payload = await res.json();
    if (payload.errors?.length) throw new Error(payload.errors.map((e: any) => e.message).join('; '));
    return payload.data?.contractAction ?? null;
  }

  return {
    ...base,
    async queryContractState(contractAddress: string, config?: any) {
      if (config) return base.queryContractState(contractAddress, config);
      const action = await queryLatest(
        `query LATEST_CONTRACT_STATE($address: HexEncoded!) { contractAction(address: $address) { state } }`,
        contractAddress,
      );
      if (!action?.state) return null;
      const { ContractState } = await import('@midnight-ntwrk/compact-runtime');
      return ContractState.deserialize(fromHex(action.state));
    },
    async queryZSwapAndContractState(contractAddress: string, config?: any) {
      if (config) return base.queryZSwapAndContractState(contractAddress, config);
      const action = await queryLatest(
        `query LATEST_BOTH($address: HexEncoded!) { contractAction(address: $address) { state zswapState transaction { block { ledgerParameters } } } }`,
        contractAddress,
      );
      if (!action?.zswapState) return null;
      const { ContractState } = await import('@midnight-ntwrk/compact-runtime');
      const { ZswapChainState, LedgerParameters } = await import('@midnight-ntwrk/ledger-v8');
      return [
        ZswapChainState.deserialize(fromHex(action.zswapState)),
        ContractState.deserialize(fromHex(action.state)),
        action.transaction?.block?.ledgerParameters
          ? LedgerParameters.deserialize(fromHex(action.transaction.block.ledgerParameters))
          : LedgerParameters.initialParameters(),
      ];
    },
  };
}

// ---------------------------------------------------------------------------
// Create connected session
// ---------------------------------------------------------------------------

export async function createConnectedSession(api: any): Promise<MidnightSession> {
  const [config, unshieldedAddress, shieldedAddress] = await Promise.all([
    api.getConfiguration(),
    api.getUnshieldedAddress(),
    api.getShieldedAddresses(),
  ]);

  setNetworkId(config.networkId);

  // ZK assets served from /contract/onetapgov-eligibility
  const zkConfigProvider = new FetchZkConfigProvider(
    new URL('/contract/onetapgov-eligibility', window.location.origin).toString(),
    window.fetch.bind(window),
  );

  const provingProvider = await api.getProvingProvider(zkConfigProvider);

  const proofProvider = {
    async proveTx(unprovenTx: any, _config: any) {
      const { CostModel } = await import('@midnight-ntwrk/ledger-v8');
      return unprovenTx.prove(provingProvider, CostModel.initialCostModel());
    },
  };

  const walletProvider: any = {
    getCoinPublicKey: () => shieldedAddress.shieldedCoinPublicKey,
    getEncryptionPublicKey: () => shieldedAddress.shieldedEncryptionPublicKey,
    balanceTx: async (tx: any) => {
      const txHex = toHex(tx.serialize());
      const balanced = await api.balanceUnsealedTransaction(txHex);
      if (!balanced?.tx) throw new Error('balanceUnsealedTransaction returned invalid result');
      const { Transaction } = await import('@midnight-ntwrk/ledger-v8');
      return Transaction.deserialize('signature', 'proof', 'binding', fromHex(balanced.tx));
    },
  };

  const midnightProvider: any = {
    submitTx: async (tx: any) => {
      const txHex = toHex(tx.serialize());
      const result = await api.submitTransaction(txHex);
      if (typeof result === 'string' && result) return result;
      if (result?.transactionId) return result.transactionId;
      if (result?.id) return result.id;
      return txHex.slice(0, 64);
    },
  };

  const publicDataProvider = createPatchedPublicDataProvider(config.indexerUri, config.indexerWsUri);
  const privateStateProvider = createPrivateStateProvider();

  return {
    api,
    config,
    providers: {
      privateStateProvider,
      publicDataProvider,
      zkConfigProvider,
      proofProvider,
      walletProvider,
      midnightProvider,
    },
    unshieldedAddress: unshieldedAddress.unshieldedAddress,
  };
}

// ---------------------------------------------------------------------------
// Compiled contract wrapper
// ---------------------------------------------------------------------------

let compiledContractCache: any = null;

async function getCompiledContract() {
  if (compiledContractCache) return compiledContractCache;

  const { CompiledContract } = await import('@midnight-ntwrk/compact-js');
  const contractModule = await import('../contract/onetapgov-eligibility/contract');
  const ContractClass: any = contractModule.Contract as any;

  compiledContractCache = (CompiledContract.make as any)('OneTapGOV Eligibility', ContractClass).pipe(
    CompiledContract.withVacantWitnesses,
    (CompiledContract.withCompiledFileAssets as any)('./contract/onetapgov-eligibility'),
  ) as any;

  return compiledContractCache;
}

// ---------------------------------------------------------------------------
// Witnesses — reads from vault + nonce + wallet secret
// ---------------------------------------------------------------------------

function readVault() {
  if (typeof window === 'undefined') return null;
  const userId = localStorage.getItem('onetapgov:currentUserId');
  if (!userId) return null;
  const key = `onetapgov:vault:${userId}`;
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function toBytes32(value: string): Uint8Array {
  const text = value || 'onetapgov:default-secret';
  const bytes = new TextEncoder().encode(text);
  const out = new Uint8Array(32);
  out.set(bytes.slice(0, 32));
  return out;
}

function makeWitnesses(userSecretHex?: string) {
  return {
    getProfile: (context: any) => {
      const vaultProfile = readVault();
      const profile = {
        age: BigInt(Math.max(0, Math.min(119, Number(vaultProfile?.age ?? 0)))),
        income: BigInt(Math.max(0, Math.min(999999999, Number(vaultProfile?.income ?? 0)))),
        percentage: BigInt(Math.max(0, Math.min(99, Number(vaultProfile?.percentage ?? 0)))),
        landholdingHectares: BigInt(Math.max(0, Math.min(9999, Number(vaultProfile?.landholding_hectares ?? 0)))),
        isFarmer: Boolean(vaultProfile?.isFarmer ?? false),
        isStudent: Boolean(vaultProfile?.isStudent ?? false),
        isWoman: Boolean(vaultProfile?.isWoman ?? false),
        isWorker: Boolean(vaultProfile?.isWorker ?? false),
        isMinority: Boolean(vaultProfile?.isMinority ?? false),
        isST: Boolean(vaultProfile?.isST ?? false),
        isSC: Boolean(vaultProfile?.isSC ?? false),
        isOBC: Boolean(vaultProfile?.isOBC ?? false),
        isEntrepreneur: Boolean(vaultProfile?.isEntrepreneur ?? false),
        parentExServiceman: Boolean(vaultProfile?.parentExServiceman ?? false),
        isFirstOrSecondChild: Boolean(vaultProfile?.isFirstOrSecondChild ?? false),
      };
      return [context.privateState, profile] as const;
    },

    getProfileNonce: (context: any) => {
      const vaultProfile = readVault();
      const nonce = String(vaultProfile?.profileNonce ?? 'onetapgov-default-nonce');
      return [context.privateState, toBytes32(nonce)] as const;
    },

    userSecret: (context: any) => {
      const secret = userSecretHex ?? localStorage.getItem('onetapgov:userSecret') ?? 'onetapgov:user-secret';
      return [context.privateState, toBytes32(String(secret))] as const;
    },
  };
}

// ---------------------------------------------------------------------------
// Deploy contract (first time)
// ---------------------------------------------------------------------------

const CONTRACT_ADDRESS_KEY = 'onetapgov:contractAddress';
const SIGNING_KEY_KEY = 'onetapgov:signingKey';

function getOrCreateSigningKey(): string {
  if (typeof window === 'undefined') return (sampleSigningKey() as any).value ?? '';
  const existing = localStorage.getItem(SIGNING_KEY_KEY);
  if (existing) return existing;
  const sk = sampleSigningKey() as any;
  const hex = sk.value ?? sk;
  localStorage.setItem(SIGNING_KEY_KEY, hex);
  return hex;
}

export async function deployEligibilityContract(
  session: MidnightSession,
): Promise<string> {
  const compiledContract = await getCompiledContract();
  const witnesses = makeWitnesses();

  const deployTxData = await (createUnprovenDeployTx as any)(
    {
      zkConfigProvider: session.providers.zkConfigProvider,
      walletProvider: session.providers.walletProvider,
    },
    {
      compiledContract: { ...compiledContract, ...witnesses },
      args: [],
      signingKey: getOrCreateSigningKey(),
    },
  );

  const contractAddress = deployTxData.public.contractAddress;

  await submitTxAsync(session.providers as any, {
    unprovenTx: deployTxData.private.unprovenTx,
  });

  // Persist private state
  await session.providers.privateStateProvider.setContractAddress(contractAddress);
  await session.providers.privateStateProvider.setSigningKey(contractAddress, deployTxData.private.signingKey);

  // Save address for future calls
  if (typeof window !== 'undefined') {
    localStorage.setItem(CONTRACT_ADDRESS_KEY, contractAddress);
  }

  // Wait for indexer to pick up the contract
  await waitForDeployment(session.providers.publicDataProvider, contractAddress);

  return contractAddress;
}

// ---------------------------------------------------------------------------
// Call evaluateEligibility on a deployed contract
// ---------------------------------------------------------------------------

export async function callEvaluateEligibility(
  session: MidnightSession,
  contractAddress: string,
): Promise<void> {
  const compiledContract = await getCompiledContract();
  const witnesses = makeWitnesses();

  const callTxData = await createUnprovenCallTx(session.providers as any, {
    compiledContract: { ...compiledContract, ...witnesses },
    contractAddress,
    circuitId: 'evaluateEligibility',
    args: [],
  });

  await submitTxAsync(session.providers as any, {
    unprovenTx: callTxData.private.unprovenTx,
    circuitId: 'evaluateEligibility',
  });
}

// ---------------------------------------------------------------------------
// High-level: deploy or call
// ---------------------------------------------------------------------------

export async function runOnChainEligibility(
  session: MidnightSession,
): Promise<{ contractAddress: string; onChain: boolean }> {
  // Check if we already have a deployed contract
  const existing = typeof window !== 'undefined'
    ? localStorage.getItem(CONTRACT_ADDRESS_KEY)
    : null;

  let contractAddress = existing;

  if (!contractAddress) {
    // First time — deploy
    contractAddress = await deployEligibilityContract(session);
  }

  // Call evaluateEligibility on the deployed contract
  await callEvaluateEligibility(session, contractAddress!);

  return { contractAddress: contractAddress!, onChain: true };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function waitForDeployment(
  publicDataProvider: any,
  contractAddress: string,
  pollIntervalMs = 2000,
  maxAttempts = 30,
): Promise<void> {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const state = await publicDataProvider.queryContractState(contractAddress);
      if (state?.data) return;
    } catch {
      // indexer may not be ready yet
    }
    await new Promise((r) => setTimeout(r, pollIntervalMs));
  }
  console.warn('Contract not indexed after timeout — proceeding anyway');
}

export function getStoredContractAddress(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(CONTRACT_ADDRESS_KEY);
}
