const readVault = () => {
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
};

const toBytes32 = (value: string): Uint8Array => {
  const text = value || 'onetapgov:default-secret';
  const bytes = new TextEncoder().encode(text);
  const out = new Uint8Array(32);
  out.set(bytes.slice(0, 32));
  return out;
};

export const witnesses = {
  getProfile: async () => {
    const vaultProfile = readVault();
    return {
      age: Number(vaultProfile?.age ?? 0),
      income: Number(vaultProfile?.income ?? 0),
      percentage: Number(vaultProfile?.percentage ?? 0),
      landholdingHectares: Number(vaultProfile?.landholding_hectares ?? 0),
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
  },
  getProfileNonce: async () => {
    const vaultProfile = readVault();
    const nonce = String(vaultProfile?.profileNonce ?? 'onetapgov-default-nonce');
    return toBytes32(nonce);
  },
  userSecret: async () => {
    if (typeof window === 'undefined') return new Uint8Array(32).fill(1);
    const wallet = (window as any).midnight?.['1am'];
    const raw = wallet?.session?.account?.address ?? localStorage.getItem('onetapgov:userSecret') ?? 'onetapgov:user-secret';
    return toBytes32(String(raw));
  },
};
