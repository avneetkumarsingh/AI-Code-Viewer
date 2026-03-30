import React, { useState, useCallback } from "react";
import { fetchCodeReview } from "./services/apiService";

const LANGUAGES = ["JavaScript", "Python", "Java", "C++", "PHP", "TypeScript"];

function App() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleReview = useCallback(async () => {
    setLoading(true); setError(""); setReview(null);
    try {
      const result = await fetchCodeReview(code, language);
      setReview(result);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, [code, language]);

  const handleClear = () => { setCode(""); setReview(null); setError(""); };

  const handleCopy = () => {
    if (review) {
      navigator.clipboard.writeText(
        `GOOD:\n${review.good}\n\nSUGGESTIONS:\n${review.suggestions}\n\nBUG FIXES:\n${review.bugs}\n\nCORRECTED CODE:\n${review.corrected}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const lines = code.split("\n").length;
  const chars = code.length;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "#1e1e1e" }}>

      {/* TOP BAR */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 16px", height: "48px", background: "#2d2d2d",
        borderBottom: "1px solid #3e3e3e", flexShrink: 0
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "18px" }}>⚡</span>
          <span style={{ fontWeight: 600, fontSize: "15px", color: "#fff" }}>AI Code Reviewer</span>
          <span style={{
            fontSize: "11px", padding: "2px 8px", borderRadius: "4px",
            background: "#0d47a1", color: "#90caf9", fontWeight: 500
          }}>OpenRouter AI</span>
        </div>

        {/* Language tabs */}
        <div style={{ display: "flex", gap: "4px" }}>
          {LANGUAGES.map(lang => (
            <button key={lang} onClick={() => setLanguage(lang)} style={{
              padding: "4px 12px", border: "none", borderRadius: "4px",
              fontSize: "12px", fontWeight: 500, cursor: "pointer",
              background: language === lang ? "#0078d4" : "transparent",
              color: language === lang ? "#fff" : "#9d9d9d",
              transition: "all 0.15s"
            }}>{lang}</button>
          ))}
        </div>

        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={handleClear} style={{
            padding: "5px 14px", border: "1px solid #3e3e3e", borderRadius: "4px",
            background: "transparent", color: "#9d9d9d", fontSize: "12px", cursor: "pointer"
          }}>Clear</button>
          <button onClick={handleReview} disabled={loading || !code.trim()} style={{
            padding: "5px 16px", border: "none", borderRadius: "4px",
            background: loading || !code.trim() ? "#1a4a7a" : "#0078d4",
            color: loading || !code.trim() ? "#555" : "#fff",
            fontSize: "12px", fontWeight: 600,
            cursor: loading || !code.trim() ? "not-allowed" : "pointer",
            transition: "all 0.15s"
          }}>{loading ? "Running..." : "▶  Run Review"}</button>
        </div>
      </div>

      {/* MAIN SPLIT LAYOUT */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* LEFT — Code Editor */}
        <div style={{
          width: "50%", display: "flex", flexDirection: "column",
          borderRight: "1px solid #3e3e3e", background: "#1e1e1e"
        }}>
          {/* Editor tab bar */}
          <div style={{
            display: "flex", alignItems: "center", height: "35px",
            background: "#2d2d2d", borderBottom: "1px solid #3e3e3e",
            padding: "0 16px"
          }}>
            <span style={{
              fontSize: "12px", color: "#d4d4d4", padding: "4px 12px",
              borderTop: "2px solid #0078d4", background: "#1e1e1e"
            }}>
              main.{language === "Python" ? "py" : language === "Java" ? "java" : language === "C++" ? "cpp" : language === "TypeScript" ? "ts" : "js"}
            </span>
          </div>

          {/* Line numbers + textarea */}
          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            <div style={{
              width: "48px", background: "#1e1e1e", color: "#555",
              fontSize: "13px", fontFamily: "Consolas, monospace",
              padding: "12px 0", textAlign: "right", paddingRight: "12px",
              lineHeight: "1.6", userSelect: "none", overflowY: "hidden", flexShrink: 0
            }}>
              {code.split("\n").map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={e => setCode(e.target.value)}
              placeholder={`// Paste your ${language} code here...`}
              spellCheck={false}
              style={{
                flex: 1, background: "#1e1e1e", border: "none", outline: "none",
                color: "#d4d4d4", fontFamily: "Consolas, 'Fira Code', monospace",
                fontSize: "13px", lineHeight: "1.6", padding: "12px",
                resize: "none", overflowY: "auto"
              }}
            />
          </div>

          {/* Status bar */}
          <div style={{
            height: "24px", background: "#007acc", display: "flex",
            alignItems: "center", padding: "0 12px", gap: "16px"
          }}>
            <span style={{ fontSize: "11px", color: "#fff" }}>{language}</span>
            <span style={{ fontSize: "11px", color: "#fff" }}>Ln {lines}, Col 1</span>
            <span style={{ fontSize: "11px", color: "#fff" }}>{chars} chars</span>
          </div>
        </div>

        {/* RIGHT — Output Panel */}
        <div style={{ width: "50%", display: "flex", flexDirection: "column", background: "#1e1e1e" }}>

          {/* Output tab */}
          <div style={{
            height: "35px", background: "#2d2d2d", borderBottom: "1px solid #3e3e3e",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "0 16px"
          }}>
            <span style={{
              fontSize: "12px", color: "#d4d4d4",
              borderTop: "2px solid #0078d4", padding: "4px 12px", background: "#1e1e1e"
            }}>Output</span>
            {review && (
              <button onClick={handleCopy} style={{
                fontSize: "11px", padding: "3px 10px", border: "1px solid #3e3e3e",
                borderRadius: "3px", background: "transparent",
                color: copied ? "#4ec9b0" : "#9d9d9d", cursor: "pointer"
              }}>{copied ? "✓ Copied" : "Copy"}</button>
            )}
          </div>

          {/* Output content */}
          <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
            {loading ? (
              <div style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                justifyContent: "center", height: "100%", gap: "12px", color: "#555"
              }}>
                <div style={{
                  width: "32px", height: "32px", border: "2px solid #3e3e3e",
                  borderTopColor: "#0078d4", borderRadius: "50%",
                  animation: "spin 0.7s linear infinite"
                }} />
                <span style={{ fontSize: "13px" }}>Analyzing code...</span>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
              </div>
            ) : error ? (
              <div style={{
                padding: "12px 16px", background: "#2d1515",
                border: "1px solid #5a1d1d", borderRadius: "4px",
                color: "#f48771", fontSize: "13px"
              }}>⚠ {error}</div>
            ) : review ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>

                {/* Good */}
                <div style={{ background: "#0d2d0d", border: "1px solid #1a4d1a", borderRadius: "6px", padding: "14px 16px" }}>
                  <div style={{ fontSize: "11px", fontWeight: 600, color: "#4ec9b0", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
                    ✓ What's Good
                  </div>
                  <pre style={{ fontSize: "13px", color: "#b5cea8", whiteSpace: "pre-wrap", fontFamily: "Consolas, monospace", lineHeight: "1.6" }}>
                    {review.good}
                  </pre>
                </div>

                {/* Suggestions */}
                <div style={{ background: "#2d2500", border: "1px solid #4d3e00", borderRadius: "6px", padding: "14px 16px" }}>
                  <div style={{ fontSize: "11px", fontWeight: 600, color: "#dcdcaa", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
                    ⚡ Suggestions
                  </div>
                  <pre style={{ fontSize: "13px", color: "#ce9178", whiteSpace: "pre-wrap", fontFamily: "Consolas, monospace", lineHeight: "1.6" }}>
                    {review.suggestions}
                  </pre>
                </div>

                {/* Bugs */}
                <div style={{ background: "#2d0d0d", border: "1px solid #5a1d1d", borderRadius: "6px", padding: "14px 16px" }}>
                  <div style={{ fontSize: "11px", fontWeight: 600, color: "#f48771", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
                    ✗ Bug Fixes
                  </div>
                  <pre style={{ fontSize: "13px", color: "#f44747", whiteSpace: "pre-wrap", fontFamily: "Consolas, monospace", lineHeight: "1.6" }}>
                    {review.bugs}
                  </pre>
                </div>

                {/* Corrected Code */}
                {review.corrected && (
                  <div style={{ background: "#0a1628", border: "1px solid #1a3a5c", borderRadius: "6px", padding: "14px 16px" }}>
                    <div style={{ fontSize: "11px", fontWeight: 600, color: "#60a5fa", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
                      ✦ Corrected Code
                    </div>
                    <pre style={{ fontSize: "13px", color: "#a9d1f7", whiteSpace: "pre-wrap", fontFamily: "Consolas, monospace", lineHeight: "1.6" }}>
                      {review.corrected}
                    </pre>
                  </div>
                )}

              </div>
            ) : (
              <div style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                justifyContent: "center", height: "100%", gap: "8px", color: "#555"
              }}>
                <span style={{ fontSize: "32px" }}>▶</span>
                <span style={{ fontSize: "13px" }}>Click "Run Review" to analyze your code</span>
              </div>
            )}
          </div>

          {/* Bottom status */}
          <div style={{
            height: "24px", background: "#007acc", display: "flex",
            alignItems: "center", padding: "0 12px"
          }}>
            <span style={{ fontSize: "11px", color: "#fff" }}>
              {loading ? "Running..." : review ? "Review complete" : "Ready"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;