import { useState } from "react";
import { CodeBlock } from "../components/CodeBlock";

const MAX_INTEGER = Number.MAX_SAFE_INTEGER;

const sumToNIterative = (n: number): number => {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
};

const sumToNFormula = (n: number): number => {
  return (n * (n + 1)) / 2;
};

const sumToNReduce = (n: number): number => {
  return Array.from({ length: n }, (_, i) => i + 1).reduce(
    (sum, num) => sum + num,
    0
  );
};

export default function ThreeWaysSum() {
  const [inputNumber, setInputNumber] = useState<number>(0);
  const [result1, setResult1] = useState<number | null>(null);
  const [result2, setResult2] = useState<number | null>(null);
  const [result3, setResult3] = useState<number | null>(null);
  const [error, setError] = useState("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setError("");

    const num = parseInt(event.target.value, 10);
    setInputNumber(num);

    if (isNaN(num)) {
      setResult1(null);
      setResult2(null);
      setResult3(null);
      return;
    }

    const maxN = Math.floor(Math.sqrt(2 * MAX_INTEGER));

    if (num > maxN) {
      setError(`Number too large! Maximum allowed: ${MAX_INTEGER}`);
      setResult1(null);
      setResult2(null);
      setResult3(null);
      return;
    }

    if (num < 0) {
      setError("Please enter a positive number");
      setResult1(null);
      setResult2(null);
      setResult3(null);
      return;
    }

    setResult1(sumToNIterative(num));
    setResult2(sumToNFormula(num));
    setResult3(sumToNReduce(num));
  };

  return (
    <section className="flex flex-col justify-center items-center px-4 py-8 min-h-screen">
      <h1 className="mb-8 font-bold text-2xl sm:text-3xl text-center">
        Sum to N in Three Ways
      </h1>

      <div className="flex flex-col mb-8">
        <label htmlFor="numberInput" className="mr-4 mb-2 md:mb-0 text-lg">
          Enter a number:
        </label>
        <input
          id="numberInput"
          type="number"
          value={isNaN(inputNumber) ? "" : inputNumber}
          onChange={handleInputChange}
          className="p-2 border border-gray-300 rounded-md w-full md:w-auto text-black"
          placeholder="e.g., 10"
        />
        {error && <span className="p-2 text-red-600">{error}</span>}
      </div>

      <div className="gap-4 md:gap-8 grid grid-cols-1 md:grid-cols-3">
        <CodeBlock title="First Solution (Iterative):" result={result1}>
          {`function sumToN(n: number) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}`}
        </CodeBlock>

        <CodeBlock title="Second Solution (Formula):" result={result2}>
          {`function sumToN(n: number) {
  return (n * (n + 1)) / 2;
}`}
        </CodeBlock>

        <CodeBlock title="Third Solution (Reduce):" result={result3}>
          {`function sumToN(n: number) {
  return Array.from({ length: n }, (_, i) => i + 1).reduce(
    (sum, num) => sum + num,
    0
  );
}`}
        </CodeBlock>
      </div>
    </section>
  );
}
