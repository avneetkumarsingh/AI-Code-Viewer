// src/services/apiService.js

const API_URL = "https://openrouter.ai/api/v1/chat/completions";

export async function fetchCodeReview(code, language) {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_API_KEY;
  if (!apiKey) throw new Error("API key not found. Please set VITE_OPENROUTER_API_KEY in your .env file.");

  const prompt = `Review the following ${language} code. Respond in exactly 4 sections with these exact headings:
1) What is good
2) Suggestions for improvement
3) Bug fixes
4) Corrected code

In section 4, provide the complete corrected version of the code with all bugs fixed and suggestions applied. Code:
\`\`\`${language}
${code}
\`\`\``;

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
      "HTTP-Referer": "http://localhost:5174", 
      "X-Title": "AI Code Reviewer"
    },
    body: JSON.stringify({
      model: "openrouter/auto",
      max_tokens: 2048,
      temperature: 0.4,
      messages: [
        { role: "user", content: prompt }
      ]
    })
  });

  if (!res.ok) {
    let msg = "Failed to fetch AI review.";
    try {
      const err = await res.json();
      msg = err.error?.message || msg;
    } catch {}
    throw new Error(msg);
  }

  const data = await res.json();
  const text = data.choices?.[0]?.message?.content || "";

  const goodMatch = text.match(/(?:1\)|What's Good:?|What is good:?)([\s\S]*?)(?:2\)|Suggestions|Suggestions for improvement:?)/i);
  const suggestionsMatch = text.match(/(?:2\)|Suggestions|Suggestions for improvement:?)([\s\S]*?)(?:3\)|Bug Fixes|Bug fixes:?)/i);
  const bugsMatch = text.match(/(?:3\)|Bug Fixes|Bug fixes:?)([\s\S]*?)(?:4\)|Corrected code|Corrected Code:?)/i);
  const correctedMatch = text.match(/(?:4\)|Corrected code|Corrected Code:?)([\s\S]*)/i);

  return {
    good: goodMatch ? goodMatch[1].trim() : text,
    suggestions: suggestionsMatch ? suggestionsMatch[1].trim() : "No suggestions.",
    bugs: bugsMatch ? bugsMatch[1].trim() : "No bugs found.",
    corrected: correctedMatch ? correctedMatch[1].trim() : ""
  };
}