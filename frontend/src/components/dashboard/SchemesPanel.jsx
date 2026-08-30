'use client';
import { useState } from 'react';
import SchemeCard from './SchemeCard';
import DocumentChecklist from './DocumentChecklist';
import RecommendedSchemesButton from './RecommendedSchemesButton';

// Import scheme catalog directly — no API needed
import { educationSchemes } from '../../lib/data/educationSchemes';
import { agricultureSchemes } from '../../lib/data/farmerSchemes';
import { womenSchemes } from '../../lib/data/womenSchemes';

const schemeCatalog = [...educationSchemes, ...agricultureSchemes, ...womenSchemes];

export default function SchemesPanel() {
    const [selected, setSelected] = useState(null);
    const [userDocs, setUserDocs] = useState([]);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div
                style={{
                    background: '#fff',
                    border: '1px solid #E2E8F0',
                    borderRadius: 12,
                    overflow: 'hidden',
                    boxShadow: '0 2px 8px rgba(15,23,42,0.04)',
                }}
            >
                <div style={{ padding: '14px 16px 0' }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>
                        Available Schemes
                    </div>
                    <div style={{ fontSize: 11.5, color: '#94A3B8', marginTop: 2 }}>
                        {schemeCatalog.length} schemes across 3 sectors
                    </div>
                    <RecommendedSchemesButton />
                </div>

                <div
                    style={{
                        padding: '0 14px 14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                    }}
                >
                    {schemeCatalog.map((scheme) => (
                        <SchemeCard
                            key={scheme.scheme_code}
                            scheme={scheme}
                            selected={selected?.scheme_code === scheme.scheme_code}
                            onClick={setSelected}
                        />
                    ))}
                </div>
            </div>

            {selected && (
                <div
                    style={{
                        background: '#fff',
                        border: '1px solid #E2E8F0',
                        borderRadius: 12,
                        padding: '14px 16px',
                        boxShadow: '0 2px 8px rgba(15,23,42,0.04)',
                    }}
                >
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            justifyContent: 'space-between',
                            gap: 10,
                            marginBottom: 2,
                        }}
                    >
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#0F172A' }}>
                            {selected.scheme_name}
                        </div>
                        {selected.official_link && (
                            <a
                                href={selected.official_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 5,
                                    padding: '5px 12px',
                                    background: '#2563EB',
                                    color: '#fff',
                                    borderRadius: 7,
                                    fontSize: 11.5,
                                    fontWeight: 600,
                                    textDecoration: 'none',
                                    whiteSpace: 'nowrap',
                                    flexShrink: 0,
                                }}
                            >
                                Apply on Official Portal
                            </a>
                        )}
                    </div>

                    {selected.conditions && selected.conditions.length > 0 && (
                        <div style={{ margin: '10px 0' }}>
                            <div style={{ fontSize: 11, color: '#64748B', fontWeight: 600, marginBottom: 4 }}>
                                Eligibility Criteria
                            </div>
                            {selected.conditions.map((c, i) => (
                                <div key={i} style={{ fontSize: 12, color: '#64748B', paddingLeft: 10, marginBottom: 2 }}>
                                    &bull; {c.human_readable_condition}
                                </div>
                            ))}
                        </div>
                    )}

                    <div style={{ borderTop: '1px solid #F1F5F9', paddingTop: 12, marginTop: 4 }}>
                        <DocumentChecklist scheme={selected} userDocs={userDocs} onUpdate={setUserDocs} />
                    </div>
                </div>
            )}
        </div>
    );
}
