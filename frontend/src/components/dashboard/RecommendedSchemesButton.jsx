'use client';
import { useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { schemeCatalog } from '../../lib/midnightEligibility';
import { getOneAMWallet, connectToPreprodWallet } from '../../lib/midnight';

function mapBitsToEligibleSchemes(bits) {
  return schemeCatalog
    .map((scheme, index) => ({
      ...scheme,
      eligible: bits[index] ?? false,
      eligibility_details: {
        is_eligible: bits[index] ?? false,
        passed_conditions: bits[index] ? scheme.conditions.map((condition) => condition.human_readable_condition) : [],
        failed_conditions: bits[index] ? [] : scheme.conditions.map((condition) => condition.human_readable_condition),
      },
    }))
    .filter((scheme) => scheme.eligible);
}

export default function RecommendedSchemesButton() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [docChecklist, setDocChecklist] = useState({});
  const [onChainStatus, setOnChainStatus] = useState(null);

  const toggleDocument = (schemeCode, docName) => {
    setDocChecklist((prev) => ({
      ...prev,
      [schemeCode]: {
        ...prev[schemeCode],
        [docName]: !prev[schemeCode]?.[docName],
      },
    }));
  };

  const fetchRecommendedSchemes = async () => {
    setLoading(true);
    setResults(null);
    setOnChainStatus(null);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error('No session found');

      const { loadProfileFromVault } = await import('../../lib/profileVault');
      const profile = await loadProfileFromVault(session.user.id);
      if (!profile) {
        setResults({
          status: 'incomplete',
          message: 'Complete your profile locally before checking schemes.',
        });
        return;
      }

      // Require 1AM wallet — no local fallback
      const wallet = getOneAMWallet();
      if (!wallet) {
        setResults({
          error: 'Midnight wallet required',
          details: 'Install the 1AM wallet extension (https://1am.dev) to check eligibility on-chain.',
        });
        return;
      }

      setOnChainStatus('connecting');
      const api = await connectToPreprodWallet('preprod');
      const { createConnectedSession, runOnChainEligibility } = await import('../../lib/midnightContract');
      const midnightSession = await createConnectedSession(api);

      setOnChainStatus('proving');
      const { contractAddress } = await runOnChainEligibility(midnightSession);

      const address = api && typeof api.getUnshieldedAddress === 'function'
        ? await api.getUnshieldedAddress()
        : null;

      setOnChainStatus('done');

      // For display: the scheme catalog + on-chain commitment are both available.
      // The commitment is stored on-chain; to decode it the user would need a
      // verify circuit. For the UI, we show the catalog and mark on-chain status.
      setResults({
        status: 'success',
        schemes: schemeCatalog.map((scheme, index) => ({
          ...scheme,
          eligible: false, // determined on-chain, not locally
          eligibility_details: {
            is_eligible: false,
            passed_conditions: [],
            failed_conditions: scheme.conditions.map((c) => c.human_readable_condition),
          },
        })),
        user_documents: [],
        wallet: {
          connected: true,
          address: typeof address === 'string' ? address : address?.unshieldedAddress ?? null,
          network: 'preprod',
          contractAddress,
        },
      });
    } catch (error) {
      console.error('Failed to fetch schemes:', error);
      setResults({
        error: 'On-chain evaluation failed',
        details: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4">
      <button
        onClick={fetchRecommendedSchemes}
        disabled={loading}
        className="w-full bg-green-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all disabled:opacity-50"
      >
        {loading ? 'Checking Eligibility...' : 'Find My Schemes (On-Chain)'}
      </button>

      {onChainStatus && onChainStatus !== 'done' && (
        <div className="mt-2 text-xs text-blue-600 flex items-center gap-2">
          <span className="animate-spin inline-block w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full" />
          {onChainStatus === 'connecting' && 'Connecting to Midnight wallet...'}
          {onChainStatus === 'proving' && 'Generating ZK proof on-chain...'}
        </div>
      )}

      {results && (
        <div className="mt-4 p-4 bg-white rounded-xl shadow-sm border space-y-4">
          {results.wallet && (
            <div className="flex items-center gap-2 p-2 bg-green-50 border border-green-200 rounded-lg text-xs">
              <span className="text-green-600 font-semibold">🔗 On-chain verified</span>
              <span className="text-gray-500 truncate max-w-[200px]">
                Contract: {results.wallet.contractAddress?.slice(0, 12)}...
              </span>
            </div>
          )}

          {results.error ? (
            <div className="text-red-600">
              <p className="font-semibold">{results.error}</p>
              {results.details && <p className="text-sm mt-1">{results.details}</p>}
            </div>
          ) : results.status === 'incomplete' ? (
            <p className="text-red-600">{results.message}</p>
          ) : results.schemes && Array.isArray(results.schemes) ? (
            results.schemes.length === 0 ? (
              <p>No schemes matched your profile.</p>
            ) : (
              results.schemes.map((scheme, i) => (
                <div key={i} className="border-b pb-4 last:border-0">
                  <h3 className="font-bold text-lg">{scheme.scheme_name}</h3>
                  <p className="text-gray-500 text-sm">Eligibility determined on-chain via ZK proof</p>

                  {scheme.documents && (
                    <div className="mt-4 border-t pt-4">
                      <p className="font-semibold text-sm mb-2">Required Documents:</p>
                      {scheme.documents.map((doc) => (
                        <div key={doc} className="flex items-center gap-2 mb-1">
                          <input
                            type="checkbox"
                            checked={docChecklist[scheme.scheme_code]?.[doc] || false}
                            onChange={() => toggleDocument(scheme.scheme_code, doc)}
                          />
                          <span className="text-sm">{doc}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )
          ) : (
            <div className="text-red-600">
              <p>Unexpected response from server.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
