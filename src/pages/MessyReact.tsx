import { useMemo } from "react";
import { WalletRow } from "../components/WalletRow";
import { usePrices } from "../hooks/usePrices";
import {
  useWalletBalances,
  type WalletBalance,
} from "../hooks/useWalletBalances";

interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

const getPriority = (blockchain: string): number => {
  switch (blockchain) {
    case "Osmosis":
      return 100;
    case "Ethereum":
      return 50;
    case "Arbitrum":
      return 30;
    case "Zilliqa":
      return 20;
    case "Neo":
      return 20;
    default:
      return -99;
  }
};

export default function MessyReact() {
  const balances = useWalletBalances();
  const prices = usePrices();

  const sortedBalances = useMemo(() => {
    return balances
      .filter((balance: WalletBalance) => {
        const balancePriority = getPriority(balance.blockchain);
        return balancePriority > -99 && balance.amount > 0;
      })
      .sort((lhs: WalletBalance, rhs: WalletBalance) => {
        const leftPriority = getPriority(lhs.blockchain);
        const rightPriority = getPriority(rhs.blockchain);
        return rightPriority - leftPriority;
      });
  }, [balances]);

  const formattedBalances = useMemo(() => {
    return sortedBalances.map(
      (balance: WalletBalance): FormattedWalletBalance => {
        return {
          ...balance,
          formatted: balance.amount.toFixed(2),
        };
      }
    );
  }, [sortedBalances]);

  const rows = formattedBalances.map((balance: FormattedWalletBalance) => {
    const usdValue = prices[balance.currency] * balance.amount;
    return (
      <WalletRow
        key={`${balance.blockchain}-${balance.currency}`}
        amount={balance.formatted}
        usdValue={usdValue}
        currency={balance.currency}
        blockchain={balance.blockchain}
      />
    );
  });

  return (
    <section className="mx-auto p-6 max-w-4xl">
      <h1 className="p-6 font-bold text-3xl">Wallet Balances</h1>
      {rows.length > 0 ? rows : <p>No balances to display</p>}
    </section>
  );
}
