import { useEffect, useMemo, useRef } from "react";
import currencyData from "../data/currencies.ts";
import { useTokenConverter } from "../hooks/useTokenConverter.tsx";
import type { Token } from "../types/token.ts";

interface PriceInfo {
  currency: string;
  price: number;
  date: Date;
}

const tokenSvg = (token: string) => {
  return token ? `/assets/tokens/${token}.svg` : undefined;
};

export default function FancyForm() {
  const {
    amount,
    convertedToken,
    error,
    fromToken,
    isSubmitting,
    prices,
    toToken,
    setAmount,
    setConvertedToken,
    setError,
    setFromToken,
    setIsSubmitting,
    setPrices,
    setToToken,
  } = useTokenConverter();
  const timeoutRef = useRef<number | null>(null);

  const currencies = useMemo(() => {
    const data = currencyData as unknown as PriceInfo[];
    const uniqueData = Array.from(
      new Map(data.map((item) => [item.currency, item])).values()
    );

    return uniqueData;
  }, []);

  useEffect(() => {
    fetch("https://interview.switcheo.com/prices.json")
      .then((r) => r.json())
      .then((data: PriceInfo[]) => {
        const priceMap: Record<string, number> = {};
        data.forEach((p) => {
          priceMap[p.currency] = p.price;
        });
        setPrices(priceMap);
      });
  }, []);

  const fromPrice = (prices && prices[fromToken]) || 0;
  const toPrice = (prices && prices[toToken]) || 0;

  const isValid = () => {
    setError("");
    if (!amount || Number(amount) <= 0) {
      setError("Enter a valid positive amount");
      setConvertedToken("");
      return false;
    }
    if (fromToken === toToken) {
      setError("Choose two different tokens");
      setConvertedToken("");
      return false;
    }
    return true;
  };

  const convertToken = () => {
    if (!fromPrice || !toPrice) return "";
    const amt = Number(amount);
    if (isNaN(amt)) return "";

    const result = ((amt * fromPrice) / toPrice).toFixed(6);

    setConvertedToken(result);
  };

  const submit = () => {
    setIsSubmitting(true);
    if (!isValid()) {
      setIsSubmitting(false);
      return;
    }

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      convertToken();
      setIsSubmitting(false);
    }, 1_000);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <section className="flex justify-center items-center p-8 min-h-screen text-slate-100">
      <div className="shadow-2xl backdrop-blur-lg p-8 rounded-xl w-full max-w-lg">
        <h2 className="mb-6 font-semibold text-black text-2xl text-center">
          Token Swap
        </h2>

        <div className="space-y-4">
          {/* From Token */}
          <div>
            <label className="flex items-center gap-1 mb-1 font-medium text-black text-sm">
              From
              {tokenSvg(fromToken) && (
                <img
                  src={tokenSvg(fromToken)}
                  alt={fromToken}
                  className="inline-block ml-2 w-5 h-5"
                  onError={(e) => {
                    e.currentTarget.src = "/assets/tokens/default.jpg";
                  }}
                />
              )}
            </label>
            <select
              className="px-3 py-2 border rounded-xl w-full text-black"
              value={fromToken}
              onChange={(e) => setFromToken(e.target.value as Token)}
            >
              {currencies.map((t) => (
                <option key={`from-` + t.currency} value={t.currency}>
                  {t.currency}
                </option>
              ))}
            </select>
          </div>

          {/* To Token */}
          <div>
            <label className="flex items-center gap-1 mb-1 font-medium text-black text-sm">
              To
              {tokenSvg(toToken) && (
                <img
                  src={tokenSvg(toToken)}
                  alt={toToken}
                  className="inline-block ml-2 w-5 h-5"
                  onError={(e) => {
                    e.currentTarget.src = "/assets/tokens/default.jpg";
                  }}
                />
              )}
            </label>
            <select
              className="px-3 py-2 border rounded-xl w-full text-black"
              value={toToken}
              onChange={(e) => setToToken(e.target.value as Token)}
            >
              {currencies.map((t) => (
                <option key={`to-` + t.currency} value={t.currency}>
                  {t.currency}
                </option>
              ))}
            </select>
          </div>

          {/* Amount */}
          <div>
            <label className="block mb-1 font-medium text-black text-sm">
              Amount
            </label>
            <input
              type="number"
              className="px-3 py-2 border rounded-xl w-full text-black"
              placeholder="0.0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {convertedToken && (
            <p className="mt-1 text-black text-sm">
              ≈ {convertedToken} {toToken}
            </p>
          )}

          {error && <p className="font-medium text-red-400 text-sm">{error}</p>}

          <button
            className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-500 shadow-lg mt-2 py-2 rounded-xl w-full font-semibold transition disabled:cursor-not-allowed"
            onClick={submit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Loading..." : "Swap Tokens"}
          </button>
        </div>
      </div>
    </section>
  );
}
