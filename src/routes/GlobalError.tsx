// src/components/GlobalError.tsx
import React from "react";
const ErrorFallback: React.FC<{ error: Error; resetErrorBoundary: () => void }> = ({
  error,
  resetErrorBoundary,
}) => {
  return (
    <div className="p-8 m-4 bg-red-100 border border-red-400 rounded text-red-700">
      <h2 className="text-xl font-bold mb-2">Something went wrong!</h2>
      <pre className="whitespace-pre-wrap">{error.message}</pre>
      <button
        onClick={resetErrorBoundary}
        className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
      >
        Try Again
      </button>
    </div>
  );
};



export default ErrorFallback;
