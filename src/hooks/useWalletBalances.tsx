export interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: string;
}

export const useWalletBalances = (): WalletBalance[] => {
  return [
    { currency: "OSMO", amount: 150.5, blockchain: "Osmosis" },
    { currency: "ETH", amount: 2.5, blockchain: "Ethereum" },
    { currency: "ARB", amount: 500, blockchain: "Arbitrum" },
    { currency: "ZIL", amount: 0, blockchain: "Zilliqa" },
    { currency: "NEO", amount: 10, blockchain: "Neo" },
    { currency: "BTC", amount: 0.5, blockchain: "Bitcoin" },
  ];
};
