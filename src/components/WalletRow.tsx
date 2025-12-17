interface WalletRowProps {
  className?: string;
  usdValue: number;
  amount: string;
  currency: string;
  blockchain: string;
}

export const WalletRow: React.FC<WalletRowProps> = ({
  className,
  usdValue,
  amount,
  currency,
  blockchain,
}) => {
  return (
    <div
      className={`${className} p-4 mb-2 bg-gray-100 rounded-lg flex justify-between items-center`}
    >
      <div>
        <div className="font-bold text-lg">
          {currency} ({blockchain})
        </div>
        <div className="text-gray-600 text-sm">Amount: {amount}</div>
      </div>
      <div className="text-right">
        <div className="font-bold text-blue-700 text-lg">
          ${usdValue.toFixed(2)}
        </div>
      </div>
    </div>
  );
};
