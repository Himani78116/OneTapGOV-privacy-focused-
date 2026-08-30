export type CanonicalProfile = {
  age: number;
  income: number;
  percentage: number;
  landholding_hectares: number;
  isFarmer: boolean;
  isStudent: boolean;
  isWoman: boolean;
  isWorker: boolean;
  isMinority: boolean;
  isST: boolean;
  isSC: boolean;
  isOBC: boolean;
  isEntrepreneur: boolean;
  parentExServiceman: boolean;
  isFirstOrSecondChild: boolean;
  preferred_language?: string;
  sector?: string;
  gender?: string;
  category?: string;
  state?: string;
  district?: string;
  profileNonce: string;
};

const VAULT_PREFIX = 'onetapgov:vault:';

function coerceNumber(value: unknown, fallback = 0): number {
  if (value === null || value === undefined || value === '') return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function coerceBoolean(value: unknown, fallback = false): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (['true', '1', 'yes', 'y'].includes(normalized)) return true;
    if (['false', '0', 'no', 'n'].includes(normalized)) return false;
  }
  if (typeof value === 'number') return value !== 0;
  return fallback;
}

function makeNonce(): string {
  if (typeof crypto !== 'undefined' && 'getRandomValues' in crypto) {
    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    return Array.from(bytes)
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }
  return Math.random().toString(16).slice(2, 66).padEnd(64, '0');
}

export function getVaultKey(userId: string): string {
  return `${VAULT_PREFIX}${userId}`;
}

export function toCanonicalProfile(
  raw: Record<string, unknown> = {},
): CanonicalProfile {
  const sector = String(raw.sector ?? '').trim().toLowerCase();
  const gender = String(raw.gender ?? '').trim().toLowerCase();

  const isStudent =
    coerceBoolean(raw.isStudent, coerceBoolean(raw.is_student)) ||
    sector.includes('student') ||
    sector.includes('education');

  const isFarmer =
    coerceBoolean(raw.isFarmer, coerceBoolean(raw.is_farmer)) ||
    sector.includes('farmer') ||
    sector.includes('agriculture');

  const isWoman =
    coerceBoolean(raw.isWoman, coerceBoolean(raw.is_woman)) ||
    gender === 'female' ||
    gender === 'woman';

  const isWorker =
    coerceBoolean(raw.isWorker, coerceBoolean(raw.is_worker)) ||
    sector.includes('worker') ||
    sector.includes('employed');

  const profile: CanonicalProfile = {
    age: coerceNumber(raw.age),
    income: coerceNumber(raw.income ?? raw.annual_income),
    percentage: coerceNumber(raw.percentage ?? raw.academic_performance),
    landholding_hectares: coerceNumber(
      raw.landholding_hectares ?? raw.landholding ?? raw.land_hectares,
    ),
    isFarmer,
    isStudent,
    isWoman,
    isWorker,
    isMinority: coerceBoolean(raw.isMinority, coerceBoolean(raw.is_minority)),
    isST: coerceBoolean(raw.isST, coerceBoolean(raw.is_st)),
    isSC: coerceBoolean(raw.isSC, coerceBoolean(raw.is_sc)),
    isOBC: coerceBoolean(raw.isOBC, coerceBoolean(raw.is_obc)),
    isEntrepreneur: coerceBoolean(
      raw.isEntrepreneur,
      coerceBoolean(raw.is_entrepreneur),
    ),
    parentExServiceman: coerceBoolean(
      raw.parentExServiceman,
      coerceBoolean(raw.parent_ex_serviceman),
    ),
    isFirstOrSecondChild: coerceBoolean(
      raw.isFirstOrSecondChild,
      coerceBoolean(raw.is_first_or_second_child),
    ),
    preferred_language:
      typeof raw.preferred_language === 'string'
        ? raw.preferred_language
        : undefined,
    sector: typeof raw.sector === 'string' ? raw.sector : undefined,
    gender: typeof raw.gender === 'string' ? raw.gender : undefined,
    category:
      typeof raw.category === 'string' ? raw.category : undefined,
    state: typeof raw.state === 'string' ? raw.state : undefined,
    district:
      typeof raw.district === 'string' ? raw.district : undefined,
    profileNonce:
      typeof raw.profileNonce === 'string' && raw.profileNonce.length === 64
        ? raw.profileNonce
        : makeNonce(),
  };

  return profile;
}

export async function saveProfileToVault(
  userId: string,
  profile: Record<string, unknown>,
): Promise<Record<string, unknown>> {
  if (typeof window === 'undefined') return profile;
  // Store raw profile — preserve ALL fields including sector-specific ones
  // (institution_details, academic_performance, crops, etc.)
  localStorage.setItem(getVaultKey(userId), JSON.stringify(profile));
  return profile;
}

export async function loadProfileFromVault(
  userId: string,
): Promise<Record<string, unknown> | null> {
  if (!userId || typeof window === 'undefined') return null;
  const stored = localStorage.getItem(getVaultKey(userId));
  if (!stored) return null;

  try {
    // Return raw stored data — no transformation, no field dropping
    return JSON.parse(stored) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function clearProfileFromVault(userId: string): Promise<void> {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(getVaultKey(userId));
}
