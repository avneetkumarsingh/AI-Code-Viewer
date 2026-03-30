import { useCallback } from "react";
import { fetchCodeReview } from "../services/apiService";

const useCodeReview = () => {
  const reviewCode = useCallback(async (code, language) => {
    if (!code.trim()) throw new Error("Please enter some code.");
    if (!language) throw new Error("Please select a language.");
    return await fetchCodeReview(code, language);
  }, []);

  return { reviewCode };
};

export default useCodeReview;
