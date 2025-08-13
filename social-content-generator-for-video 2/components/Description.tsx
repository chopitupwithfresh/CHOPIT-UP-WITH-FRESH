
import React from 'react';
import type { SeoDescription } from '../types';
import CopyableListItem from './CopyableListItem';

interface DescriptionProps {
  description: SeoDescription;
}

const Description: React.FC<DescriptionProps> = ({ description }) => {
  const formattedSeo = description.seo.split('\n\n').map((paragraph, index) => (
    <p key={index}>{paragraph}</p>
  ));
  
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-red-500 mb-2">SEO Description</h3>
        <div className="bg-gray-800 p-4 rounded-md space-y-4 text-gray-300 border border-gray-700">
          {formattedSeo}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-red-500 mb-2">Chapters</h3>
        <div className="space-y-2">
          {description.chapters.map((chapter, index) => (
            <CopyableListItem key={index} text={`${chapter.time} - ${chapter.label}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Description;
