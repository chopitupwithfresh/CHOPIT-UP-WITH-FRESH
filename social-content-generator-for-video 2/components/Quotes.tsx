
import React from 'react';
import CopyableListItem from './CopyableListItem';

interface QuotesProps {
  quotes: string[];
}

const Quotes: React.FC<QuotesProps> = ({ quotes }) => {
  return (
    <ul className="space-y-3">
      {quotes.map((quote, index) => (
        <CopyableListItem key={index} text={`"${quote}"`} />
      ))}
    </ul>
  );
};

export default Quotes;
