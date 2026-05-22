import { SorobanMarketCoreClient, type MarketCoreClient } from "./contracts/market-core.js";
import type { ContractIds, TransactionSigner } from "./types/common.js";

export interface SorobanClientConfig {
  rpcUrl: string;
  networkPassphrase: string;
  contractIds: ContractIds;
  signer?: TransactionSigner;
}

export class SorobanClient {
  readonly marketCore: MarketCoreClient;

  constructor(public readonly config: SorobanClientConfig) {
    this.marketCore = new SorobanMarketCoreClient(config.contractIds.marketCore);
  }
}

export type SDK0xCast = SorobanClient;

export function create0xCastClient(config: SorobanClientConfig): SDK0xCast {
  return new SorobanClient(config);
}
