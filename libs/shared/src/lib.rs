#![no_std]

pub mod errors;
pub mod traits;
pub mod types;

pub use errors::ContractError;
pub use types::{MarketStatus, Outcome, UserPosition};
