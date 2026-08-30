/**
 * Eligibility service — matching is now done on-chain by the Compact contract.
 * This file is kept empty for backward compatibility.
 * All scheme data lives in lib/data/*Schemes.ts (catalog only).
 */

export interface EligibilityResult {
  is_eligible: boolean;
  passed_conditions: string[];
  failed_conditions: string[];
}
