import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyCommandProps {
  command: string;
  label?: string;
}

const CopyCommand: React.FC<CopyCommandProps> = ({ command, label }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <div className="bg-black border border-gray-800 rounded-xl px-4 py-3 flex items-center justify-between gap-3 group hover:border-gray-700 transition-colors">
      <div className="min-w-0">
        {label && (
          <p className="text-xs text-gray-500 mb-1 truncate">{label}</p>
        )}
        <code className="text-xs sm:text-sm font-mono text-gray-200 block overflow-x-auto whitespace-nowrap">
          <span className="text-gray-500 select-none mr-2">$</span>
          {command}
        </code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${command}`}
        className="shrink-0 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer"
      >
        {copied ? (
          <Check className="w-4 h-4 text-green-400" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
    </div>
  );
};

export default CopyCommand;
