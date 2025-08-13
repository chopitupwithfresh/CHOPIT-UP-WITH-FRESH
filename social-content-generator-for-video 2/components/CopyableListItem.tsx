
import React, { useState } from 'react';
import { CopyIcon, CheckIcon } from './IconComponents';

interface CopyableListItemProps {
  text: string;
}

const CopyableListItem: React.FC<CopyableListItemProps> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <li className="group flex items-center justify-between gap-3 bg-gray-900/50 p-3 rounded-md border border-transparent transition-colors hover:border-gray-600">
      <p className="text-gray-300 flex-1">{text}</p>
      <button
        onClick={handleCopy}
        className="p-2 rounded-md transition-colors duration-200 text-gray-400 hover:bg-gray-700 hover:text-white"
        aria-label="Copy to clipboard"
      >
        {copied ? (
          <CheckIcon className="w-5 h-5 text-green-500" />
        ) : (
          <CopyIcon className="w-5 h-5" />
        )}
      </button>
    </li>
  );
};

export default CopyableListItem;
