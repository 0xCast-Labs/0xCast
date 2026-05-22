import type { CreateMarketParams, Market, Outcome, UserPosition } from "../types/market.js";
import type { MarketId, TransactionResult } from "../types/common.js";
import { notImplemented } from "../utils/transaction.js";

export interface MarketCoreClient {
  createMarket(params: CreateMarketParams): Promise<TransactionResult<MarketId>>;
  stakeYes(marketId: MarketId, amount: bigint): Promise<TransactionResult<void>>;
  stakeNo(marketId: MarketId, amount: bigint): Promise<TransactionResult<void>>;
  resolveMarket(marketId: MarketId, outcome: Outcome): Promise<TransactionResult<void>>;
  claimWinnings(marketId: MarketId): Promise<TransactionResult<bigint>>;
  getMarket(marketId: MarketId): Promise<Market | null>;
  getUserPosition(marketId: MarketId, user: string): Promise<UserPosition>;
}

export class SorobanMarketCoreClient implements MarketCoreClient {
  constructor(public readonly contractId: string) {}

  createMarket(_params: CreateMarketParams): Promise<TransactionResult<MarketId>> {
    return notImplemented("MarketCoreClient.createMarket");
  }

  stakeYes(_marketId: MarketId, _amount: bigint): Promise<TransactionResult<void>> {
    return notImplemented("MarketCoreClient.stakeYes");
  }

  stakeNo(_marketId: MarketId, _amount: bigint): Promise<TransactionResult<void>> {
    return notImplemented("MarketCoreClient.stakeNo");
  }

  resolveMarket(_marketId: MarketId, _outcome: Outcome): Promise<TransactionResult<void>> {
    return notImplemented("MarketCoreClient.resolveMarket");
  }

  claimWinnings(_marketId: MarketId): Promise<TransactionResult<bigint>> {
    return notImplemented("MarketCoreClient.claimWinnings");
  }

  getMarket(_marketId: MarketId): Promise<Market | null> {
    return notImplemented("MarketCoreClient.getMarket");
  }

  getUserPosition(_marketId: MarketId, _user: string): Promise<UserPosition> {
    return notImplemented("MarketCoreClient.getUserPosition");
  }
}
