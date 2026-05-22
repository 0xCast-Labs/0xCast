import type { MarketId } from "./common.js";

export type Outcome = "yes" | "no" | "invalid";

export interface CreateMarketParams {
  question: string;
  closeLedger: number;
  resolver: string;
}

export interface UserPosition {
  marketId: MarketId;
  user: string;
  yesStake: bigint;
  noStake: bigint;
  claimed: boolean;
}

export interface Market {
  id: MarketId;
  question: string;
  creator: string;
  closeLedger: number;
  outcome?: Outcome;
  resolved: boolean;
  yesStake: bigint;
  noStake: bigint;
}
