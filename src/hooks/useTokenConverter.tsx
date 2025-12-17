import { useState } from "react";
import type { Token } from "../types/token";

const usePrices = () => {
  const [prices, setPrices] = useState<Record<Token, number> | null>(null);
  return { prices, setPrices };
};

const useTokenSelection = (
  initialFrom: Token = "USD",
  initialTo: Token = "ETH"
) => {
  const [fromToken, setFromToken] = useState<Token>(initialFrom);
  const [toToken, setToToken] = useState<Token>(initialTo);
  return { fromToken, setFromToken, toToken, setToToken };
};

const useConversionAmount = () => {
  const [amount, setAmount] = useState("");
  const [convertedToken, setConvertedToken] = useState("");
  return { amount, setAmount, convertedToken, setConvertedToken };
};

const useError = () => {
  const [error, setError] = useState("");
  return { error, setError };
};

const useSubmitting = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  return { isSubmitting, setIsSubmitting };
};

export const useTokenConverter = () => {
  const { prices, setPrices } = usePrices();
  const { fromToken, setFromToken, toToken, setToToken } = useTokenSelection();
  const { amount, setAmount, convertedToken, setConvertedToken } =
    useConversionAmount();
  const { error, setError } = useError();
  const { isSubmitting, setIsSubmitting } = useSubmitting();

  return {
    prices,
    setPrices,
    fromToken,
    setFromToken,
    toToken,
    setToToken,
    amount,
    setAmount,
    convertedToken,
    setConvertedToken,
    error,
    setError,
    isSubmitting,
    setIsSubmitting,
  };
};
