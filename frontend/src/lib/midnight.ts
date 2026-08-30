export type MidnightWalletApi = {
  connect: (network: string) => Promise<unknown>;
  getUnshieldedAddress?: () => Promise<{ unshieldedAddress?: string } | string>;
  getConfiguration?: () => Promise<{ networkId?: string }>; 
};

export type MidnightWallet = {
  connect: (network: string) => Promise<MidnightWalletApi>;
};

export function getOneAMWallet(): MidnightWallet | null {
  if (typeof window === 'undefined') return null;
  const wallet = (window as any).midnight?.['1am'];
  return wallet ?? null;
}

export async function connectToPreprodWallet(network = 'preprod'): Promise<MidnightWalletApi> {
  const wallet = getOneAMWallet();
  if (!wallet) {
    throw new Error('1AM wallet not detected. Install the Midnight 1AM browser extension first.');
  }

  // Try connecting with the requested network first
  try {
    const api = await wallet.connect(network);
    return api as MidnightWalletApi;
  } catch (e: any) {
    // If network mismatch, try to detect the wallet's actual network
    if (e?.message?.includes('mismatch') || e?.message?.includes('network')) {
      console.warn(`Network mismatch on ${network}, trying to detect wallet network...`);
      // Try common networks
      for (const net of ['mainnet', 'preprod', 'preview']) {
        try {
          const api = await wallet.connect(net);
          console.log(`Connected on ${net}`);
          return api as MidnightWalletApi;
        } catch {
          continue;
        }
      }
    }
    throw e;
  }
}

export async function getWalletAddress(api?: MidnightWalletApi): Promise<string | null> {
  if (!api || typeof api.getUnshieldedAddress !== 'function') return null;

  try {
    const payload = await api.getUnshieldedAddress();
    if (typeof payload === 'string') return payload;
    return payload?.unshieldedAddress ?? null;
  } catch {
    return null;
  }
}

export function getVaultProfileForWallet(userId?: string): Record<string, unknown> | null {
  if (!userId || typeof window === 'undefined') return null;

  try {
    const key = `onetapgov:vault:${userId}`;
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}
