/**
 * Scheme catalog — re-exports all schemes for display.
 * Matching is done on-chain by the Compact contract via evaluateEligibility.
 * This file no longer contains any local eligibility logic.
 */

import { agricultureSchemes } from './data/farmerSchemes';
import { educationSchemes } from './data/educationSchemes';
import { womenSchemes } from './data/womenSchemes';

export const schemeCatalog = [...educationSchemes, ...agricultureSchemes, ...womenSchemes];
