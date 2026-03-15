use soroban_sdk::contracterror;

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum ContractError {
    NotAuthorized = 100,
    MarketNotFound = 101,
    MarketAlreadyResolved = 102,
    MarketNotEnded = 103,
    InvalidOutcome = 104,
    MarketStillActive = 105,
    InvalidDates = 106,
    MarketEnded = 107,
    AlreadyClaimed = 108,
    NoWinnings = 109,
    MarketNotResolved = 110,
    OracleNotRegistered = 200,
    DataAlreadySubmitted = 201,
    DisputeWindowExpired = 202,
    DataNotFinalized = 203,
    ProposalNotFound = 300,
    VotingPeriodEnded = 301,
    InsufficientVotingPower = 302,
    AlreadyVoted = 403,
    InsufficientLiquidity = 500,
    SlippageExceeded = 501,
    PoolNotFound = 502,
    InsufficientOutcomes = 600,
    TooManyOutcomes = 601,
}
