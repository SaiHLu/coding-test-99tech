import type React from "react";

interface CodeBlockProps {
  children: React.ReactNode;
  title: string;
  result: number | null;
}

export function CodeBlock({ children, result, title }: CodeBlockProps) {
  return (
    <div className="flex flex-col items-center shadow-md p-4 border border-gray-200 rounded-lg">
      <p className="mb-2 font-bold text-xl text-center">{title}</p>
      <pre className="bg-gray-100 p-4 rounded-md w-full sm:max-w-xs overflow-auto text-sm">
        {children}
      </pre>
      <p className="mt-4 text-lg text-center">
        Result:{" "}
        <span className="font-semibold">
          {result !== null ? result : "N/A"}
        </span>
      </p>
    </div>
  );
}
