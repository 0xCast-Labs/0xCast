#!/usr/bin/env bash
set -euo pipefail

for contract in market-core market-multi governance-token governance-core liquidity-pool liquidity-rewards oracle-integration oracle-reputation; do
  echo "Building ${contract}..."
  stellar contract build --manifest-path "contracts/${contract}/Cargo.toml"
done

echo "All contracts built successfully."
