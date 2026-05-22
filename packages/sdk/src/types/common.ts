export interface TransactionResult<T> {
  ok: boolean;
  value?: T;
  error?: string;
}

export type MarketId = bigint;

export interface ContractIds {
  marketCore: string;
  marketMulti?: string;
  governanceToken?: string;
  governanceCore?: string;
  liquidityPool?: string;
  liquidityRewards?: string;
  oracleIntegration?: string;
  oracleReputation?: string;
}

export interface SignedTransaction {
  signedXdr: string;
}

export type TransactionSigner = (
  xdr: string,
  networkPassphrase: string,
) => Promise<SignedTransaction>;
