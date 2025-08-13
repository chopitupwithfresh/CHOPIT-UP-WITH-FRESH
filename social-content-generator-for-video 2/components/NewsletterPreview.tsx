
import React from 'react';
import type { Newsletter } from '../types';

interface NewsletterPreviewProps {
  newsletter: Newsletter;
}

const NewsletterPreview: React.FC<NewsletterPreviewProps> = ({ newsletter }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
      <div className="mb-3">
        <span className="text-sm text-gray-400 font-semibold">Subject:</span>
        <p className="text-white font-bold">{newsletter.subject}</p>
      </div>
      <div className="border-t border-gray-600 pt-3">
        <p className="text-gray-300">{newsletter.blurb}</p>
      </div>
    </div>
  );
};

export default NewsletterPreview;
