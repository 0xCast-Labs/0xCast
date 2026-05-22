# @0xcast/sdk

TypeScript client surface for 0xCast Soroban contracts.

## Install

```bash
npm install @0xcast/sdk @stellar/stellar-sdk @stellar/freighter-api
```

## Usage

```ts
import { create0xCastClient } from "@0xcast/sdk";

const sdk = create0xCastClient({
  rpcUrl: "https://soroban-testnet.stellar.org",
  networkPassphrase: "Test SDF Network ; September 2015",
  contractIds: {
    marketCore: "CC...",
  },
});

const market = await sdk.marketCore.getMarket(1n);
```

## Current Surface

The SDK exports typed interfaces for the market-core client and shared transaction result types. Contract methods are intentionally routed through one client shape so transaction-building implementations can be added behind the same API without changing consumers.
