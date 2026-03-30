import React from "react";
import { FaSpinner } from "react-icons/fa";

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center">
    <FaSpinner className="animate-spin text-blue-400 text-4xl mb-2" />
    <span className="text-blue-300">Reviewing your code...</span>
  </div>
);

export default LoadingSpinner;
