
import React from 'react';
import CopyableListItem from './CopyableListItem';

interface TitleSuggestionsProps {
  titles: string[];
}

const TitleSuggestions: React.FC<TitleSuggestionsProps> = ({ titles }) => {
  return (
    <ul className="space-y-3">
      {titles.map((title, index) => (
        <CopyableListItem key={index} text={title} />
      ))}
    </ul>
  );
};

export default TitleSuggestions;
