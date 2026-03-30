import React from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { dracula } from "react-syntax-highlighter/dist/esm/styles/prism";

const CodeInput = ({ value, onChange, language }) => {
  return (
    <div className="relative">
      <textarea
        className="w-full h-64 md:h-96 bg-gray-900 text-white font-mono text-base rounded-lg border-2 border-gray-700 focus:border-blue-500 focus:shadow-blue-500/40 focus:shadow-lg outline-none p-4 resize-y transition-all duration-200"
        style={{ fontFamily: 'Fira Code, monospace' }}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={`Paste your ${language} code here...`}
        spellCheck={false}
        autoFocus
      />
      {value && (
        <div className="absolute inset-0 pointer-events-none opacity-30 z-0 rounded-lg overflow-auto">
          <SyntaxHighlighter
            language={language.toLowerCase()}
            style={dracula}
            customStyle={{ margin: 0, background: 'transparent', fontSize: '1rem', fontFamily: 'Fira Code, monospace' }}
          >
            {value}
          </SyntaxHighlighter>
        </div>
      )}
    </div>
  );
};

export default CodeInput;
