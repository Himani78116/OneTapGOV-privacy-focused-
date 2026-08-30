# OneTapGOV — Privacy-Preserving Government Scheme Eligibility

OneTapGOV helps Indians discover government schemes they qualify for by matching their profile (income, age, sector, category) against eligibility rules. The original version stored every user's sensitive personal data in Supabase — income, Aadhaar-linked demographics, and category flags all sitting in a centralised database. **This version replaces that with Midnight Network**: profile data stays in the browser, eligibility is proven via a zero-knowledge circuit, and only an opaque cryptographic commitment reaches the chain. Same functionality, no privacy trade-off.

---

## Architecture

```
┌──────────────────────┐     ┌──────────────────────────┐     ┌─────────────────┐
│  Browser (client)    │     │  Supabase (optional)     │     │  Midnight chain  │
│                      │     │                          │     │                 │
│  Chat UI (Next.js)   │────▶│  Auth + profile storage   │     │  ZK commitment   │
│  ├─ Groq LLM (chat)  │     └──────────────────────────┘     │  to eligibility  │
│  ├─ Sarvam (voice)   │                                       │  vector (32-bit) │
│  ├─ Profile vault     │──── witness reads ──────────────────▶│                 │
│  │  (localStorage)    │     getProfile / getProfileNonce     │  evaluateElig.   │
│  └─ 1AM wallet        │──── deploy + prove tx ──────────────▶│  circuit         │
│                      │     1AM DApp Connector API            │                 │
└──────────────────────┘                                       └─────────────────┘
```

**Data flow:** Chat assistant collects profile → stored in browser vault → ZK circuit reads profile via witness → produces a `persistentCommit` of a 32-bit eligibility vector → only the commitment is stored on-chain. No income, name, age, or demographic data is ever disclosed to the ledger.

---

## Why Midnight?

| Capability | How OneTapGOV uses it |
|---|---|
| **ZK circuits (Compact)** | `evaluateEligibility` circuit evaluates 32 scheme rules against a private `Profile` struct entirely in zero-knowledge |
| **Persistent commitments** | `persistentCommit` stores a commitment to the eligibility bit-vector — verifiable but opaque |
| **Witness pattern** | `getProfile`, `getProfileNonce`, `userSecret` witnesses feed private data from the browser vault into the circuit without exposing it to the chain |
| **Dust-free proving** | 1AM wallet handles proof generation and transaction submission — no token swaps needed |

**What stays private:** Name, age, income, percentage, landholding, sector, gender, category (SC/ST/OBC), and all boolean flags. Only the 32-bit commitment is on-chain. The `persistentHash` of the user's secret key is used to key commitments, so observers cannot link commitments to identities.

---

## Build & Run

### 1. Compile the Compact contract

```bash
cd contract
npx compact compile src/onetapgov-eligibility.compact managed/onetapgov-eligibility
```

This produces:
- `managed/onetapgov-eligibility/zkir/evaluateEligibility.zkir` — ZK circuit
- `managed/onetapgov-eligibility/keys/evaluateEligibility.prover` — prover key
- `managed/onetapgov-eligibility/keys/evaluateEligibility.verifier` — verifier key
- `managed/onetapgov-eligibility/contract/index.js` — compiled contract JS

### 2. Install frontend dependencies

```bash
cd frontend
pnpm install          # project uses pnpm (pnpm-lock.yaml present)
```

### 3. Set environment variables

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GROQ_API_KEY=your_groq_api_key
```

### 4. Copy ZK assets to public (required for on-chain proving)

```bash
mkdir -p frontend/public/contract/onetapgov-eligibility
cp -r contract/managed/onetapgov-eligibility/keys frontend/public/contract/onetapgov-eligibility/
cp -r contract/managed/onetapgov-eligibility/zkir frontend/public/contract/onetapgov-eligibility/
```

### 5. Start the frontend

```bash
cd frontend
pnpm dev
# → http://localhost:3000
```

### 6. For on-chain flow

- Install the [1AM wallet](https://1am.dev) browser extension
- Connect to **preprod** network
- Complete your profile through the chat assistant
- Click **"Find My Schemes (On-Chain)"** — first visit deploys the contract, subsequent visits call `evaluateEligibility`

---

## Compile Evidence

The compiled ZK assets are checked into the repo at:

```
contract/managed/onetapgov-eligibility/
├── keys/
│   ├── evaluateEligibility.prover
│   └── evaluateEligibility.verifier
├── zkir/
│   ├── evaluateEligibility.zkir
│   └── evaluateEligibility.bzkir
└── compiler/
    ├── contract-info.json
    └── contract-manifest.json
```

The circuit is ~32 scheme rules evaluated in a single `evaluateEligibility` export. Compact language version: `>= 0.26`. Contract dependencies: `@midnight-ntwrk/compact-runtime@0.19.0`, `@midnight-ntwrk/compact-js@2.5.1`.

---

## Limitations

- **32 scheme slots max** — the circuit uses a fixed `Vector<32, Boolean>`; adding more schemes requires redeploying the contract
- **Static scheme rules** — rules are hardcoded in the constructor; no on-chain governance to update them after deployment
- **Single-user-per-commitment model** — `matchCommitments` maps `persistentHash(pk)` to a commitment; changing the secret key creates an unlinkable new commitment
- **ZK assets must be served from the frontend** — proving happens client-side via `FetchZkConfigProvider`; assets must be copied to `public/`
- **No on-chain eligibility query** — the commitment proves "I am eligible for these schemes" but a third party must trust the frontend to reveal the mapping (no public verifier endpoint exposed)
- **Voice input (Sarvam API)** — requires API key; falls back to text-only
- **Supabase is optional** — auth can be skipped; the vault lives in `localStorage`

---

## Next Steps

- [ ] Add an on-chain verifier endpoint so any party can check eligibility without trusting the frontend
- [ ] Support dynamic scheme registry — governance contract to add/remove/update rules without redeployment
- [ ] Migrate from localStorage vault to encrypted wallet-backed private state
- [ ] Add unit tests for `schemeMatches` circuit logic and frontend witness builders
- [ ] Publish Compact compiler output artifacts (`.zkir` / `.bzkir`) with version metadata for reproducibility
