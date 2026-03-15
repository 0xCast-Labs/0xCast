# 0xCast

0xCast is a decentralized prediction market protocol being built on Stellar using Soroban smart contracts.

This repository currently contains the full project scaffold (contracts, shared library, scripts, SDK skeleton, and CI) and the implementation roadmap is tracked through open GitHub issues.

## What 0xCast Aims to Deliver

- Binary prediction markets (YES/NO)
- Multi-outcome markets (3 to 10 outcomes)
- XLM-denominated market participation
- AMM-based liquidity pools and LP rewards
- Oracle-based market resolution with dispute windows
- Governance token and proposal voting system
- TypeScript SDK for contract interaction
- Frontend integration with Freighter wallet

## Current Repository Status

Current state is scaffold-first and implementation is in progress.

### Implemented In This Repository Now

- Cargo workspace with 8 contract crates
- Shared Rust crate for common types, traits, and error codes
- CI workflow for build, test, formatting, and lint checks
- Deployment and interaction script skeletons
- TypeScript SDK package skeleton (`@0xcast/sdk`)

### Not Implemented Yet (Planned)

- Contract business logic for market lifecycle, governance, liquidity, and oracle flows
- Full deployment automation with real contract ID manifesting
- Production-ready SDK methods and end-to-end tests
- Frontend market dashboard/trading UI and PWA behavior

## Open-Issue Roadmap (Source of Truth)

Roadmap items are currently represented by open issues #42 through #61 in `0xCast-Labs/0xCast`, including:

- Core market contracts and staking/claims
- Multi-outcome market contract
- Governance token and governance core contracts
- Liquidity pool and liquidity rewards contracts
- Oracle integration and oracle reputation contracts
- Integration tests, security hardening, and TTL/gas work
- SDK, frontend integration, UI components, CI/CD, and production readiness

## Technology Stack

- Blockchain: Stellar
- Smart Contracts: Soroban (Rust)
- Shared Contract Types: Rust crate (`libs/shared`)
- SDK: TypeScript (`packages/sdk`)
- Wallet Target (planned): Freighter
- CI: GitHub Actions

## Project Structure

```text
0xCast/
├── Cargo.toml
├── Cargo.lock
├── contracts/
│   ├── market-core/
│   ├── market-multi/
│   ├── liquidity-pool/
│   ├── liquidity-rewards/
│   ├── governance-token/
│   ├── governance-core/
│   ├── oracle-integration/
│   └── oracle-reputation/
├── libs/
│   └── shared/
├── packages/
│   └── sdk/
├── scripts/
│   ├── build.sh
│   ├── deploy-testnet.sh
│   ├── deploy-mainnet.sh
│   ├── initialize-contracts.sh
│   ├── config/
│   │   ├── testnet.env
│   │   └── mainnet.env
│   └── interact/
│       ├── create-market.sh
│       ├── stake.sh
│       └── resolve.sh
└── .github/
		├── workflows/ci.yml
		└── dependabot.yml
```

## Prerequisites

- Rust stable toolchain
- `wasm32-unknown-unknown` target
- Stellar CLI (`stellar`)
- Node.js 20+ and npm
- GitHub CLI (`gh`) optional for issue operations

## Local Setup

```bash
# 1) clone
git clone git@github.com:0xCast-Labs/0xCast.git
cd 0xCast

# 2) rust target for Soroban contract builds
rustup target add wasm32-unknown-unknown

# 3) verify toolchain
cargo --version
stellar --version
node --version
npm --version
```

## Build, Test, and Lint

```bash
# Build all contract crates via scaffold script
./scripts/build.sh

# Cargo checks/tests across workspace
cargo check --workspace
cargo test --all

# Formatting and linting
cargo fmt --all --check
cargo clippy --all -- -D warnings
```

## Network Configuration

Environment scaffolds are provided in:

- `scripts/config/testnet.env`
- `scripts/config/mainnet.env`

Example usage:

```bash
# Testnet
set -a
source scripts/config/testnet.env
set +a
echo "$STELLAR_NETWORK"   # expected: testnet
echo "$RPC_URL"

# Mainnet
set -a
source scripts/config/mainnet.env
set +a
echo "$STELLAR_NETWORK"   # expected: mainnet
echo "$RPC_URL"
```

## Deployment Commands (Scaffold + Placeholders)

The scripts exist now, but deployment internals are still placeholder-level.

```bash
# Testnet deployment flow
./scripts/deploy-testnet.sh

# Mainnet deployment flow (explicit confirmation prompt)
./scripts/deploy-mainnet.sh

# Post-deploy initialization hook
./scripts/initialize-contracts.sh
```

When implementation is added, this section will include concrete command examples such as:

```bash
# Example shape only, replace placeholders with real values
stellar contract deploy \
	--network "$STELLAR_NETWORK" \
	--source <DEPLOYER_IDENTITY> \
	--wasm target/wasm32-unknown-unknown/release/<CONTRACT>.wasm

stellar contract invoke \
	--network "$STELLAR_NETWORK" \
	--source <ADMIN_IDENTITY> \
	--id <CONTRACT_ID> \
	-- initialize
```

## Contract Modules

Contract crates currently contain minimal `initialize` placeholders and are intended to evolve into:

- `market-core`: binary market creation, staking, resolution, claims
- `market-multi`: 3-10 outcome markets and proportional payouts
- `liquidity-pool`: AMM pools and swaps
- `liquidity-rewards`: epoch-based LP rewards
- `governance-token`: fungible governance token (planned SEP-41 style behavior)
- `governance-core`: proposals and token-weighted voting
- `oracle-integration`: oracle submissions, disputes, finalization
- `oracle-reputation`: bonding, trust score, slashing lifecycle

## Shared Library

`libs/shared` provides common contract-level building blocks:

- `errors.rs`: canonical protocol error enum
- `types.rs`: shared contract data types (e.g., market status and outcomes)
- `traits.rs`: trait surfaces for cross-module usage patterns

## SDK Skeleton

`packages/sdk` currently provides typed scaffolding:

- `src/client.ts`: base client config shape
- `src/contracts/*`: contract-specific client interfaces
- `src/types/*`: shared SDK types
- `src/utils/*`: transaction and error helpers

Planned next step is replacing placeholders with executable Soroban transaction builders, simulation helpers, and Freighter signing support.

## Frontend Scope (Planned)

Frontend work is planned and tracked in issues (hooks migration and UI components). This repository currently does not include a completed frontend application.

Planned frontend capability includes:

- Market dashboard and market cards
- Market creation wizard
- Trading interface with AMM-aware pricing
- Freighter wallet integration
- PWA/mobile optimization

## CI/CD

GitHub workflow file:

- `.github/workflows/ci.yml`

Current pipeline includes:

- Contract build
- Workspace test execution
- Rust formatting check
- Clippy lint check
- Main-branch testnet deploy hook

Dependabot configuration:

- `.github/dependabot.yml`

## Contribution Workflow

1. Create a feature branch from `main`.
2. Keep each branch scoped to one issue or tightly related set.
3. Run build/test/lint locally.
4. Open a PR referencing issue numbers and include test evidence.

## License

MIT

## Contact

For questions, open an issue in this repository.
