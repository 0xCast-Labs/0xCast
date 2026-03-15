export interface TransactionResult<T> {
  ok: boolean;
  value?: T;
  error?: string;
}
