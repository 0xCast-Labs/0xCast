export interface SorobanClientConfig {
  rpcUrl: string;
  networkPassphrase: string;
}

export class SorobanClient {
  constructor(public readonly config: SorobanClientConfig) {}
}
