use soroban_sdk::{Address, Env};

pub trait MarketReadApi {
    fn market_exists(env: Env, market_id: u64) -> bool;
    fn get_market_pool_size(env: Env, market_id: u64) -> i128;
}

pub trait GovernanceReadApi {
    fn voting_power(env: Env, voter: Address) -> i128;
}
