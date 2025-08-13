
import React from 'react';
import CopyableListItem from './CopyableListItem';

interface HookSuggestionsProps {
  hooks: string[];
}

const HookSuggestions: React.FC<HookSuggestionsProps> = ({ hooks }) => {
  return (
    <ul className="space-y-3">
      {hooks.map((hook, index) => (
        <CopyableListItem key={index} text={hook} />
      ))}
    </ul>
  );
};

export default HookSuggestions;
