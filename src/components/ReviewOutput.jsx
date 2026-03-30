import React from "react";
import { FaCheckCircle, FaExclamationTriangle, FaBug, FaCopy } from "react-icons/fa";

const fadeIn = "animate-fade-in";

const ReviewOutput = ({ review }) => {
  const handleCopy = () => {
    if (!review) return;
    const text = `✅ What's Good\n${review.good}\n\n⚠️ Suggestions\n${review.suggestions}\n\n🐛 Bug Fixes\n${review.bugs}`;
    navigator.clipboard.writeText(text);
  };

  if (!review) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-gray-400">
        <span className="text-lg">AI review results will appear here.</span>
      </div>
    );
  }

  return (
    <div className={`bg-gray-900 border border-gray-700 rounded-xl shadow-lg p-6 space-y-6 ${fadeIn} relative`}>
      <button
        className="absolute top-4 right-4 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded flex items-center gap-2 text-sm shadow focus:outline-none"
        onClick={handleCopy}
        title="Copy Review"
      >
        <FaCopy /> Copy Review  
      </button>
      <div>
        <div className="flex items-center gap-2 text-green-400 text-lg font-semibold mb-1">
          <FaCheckCircle /> What's Good
        </div>
        <div className="whitespace-pre-line text-gray-200 text-base">{review.good}</div>
      </div>
      <div>
        <div className="flex items-center gap-2 text-yellow-400 text-lg font-semibold mb-1">
          <FaExclamationTriangle /> Suggestions
        </div>
        <div className="whitespace-pre-line text-gray-200 text-base">{review.suggestions}</div>
      </div>
      <div>
        <div className="flex items-center gap-2 text-red-400 text-lg font-semibold mb-1">
          <FaBug /> Bug Fixes
        </div>
        <div className="whitespace-pre-line text-gray-200 text-base">{review.bugs}</div>
      </div>
    </div>
  );
};

export default ReviewOutput;
