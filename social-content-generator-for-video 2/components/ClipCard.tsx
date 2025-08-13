
import React from 'react';
import type { Clip } from '../types';
import { FilmIcon, QuoteIcon, SubtitleIcon } from './IconComponents';

interface ClipCardProps {
  clip: Clip;
}

const ClipCard: React.FC<ClipCardProps> = ({ clip }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-5 border border-gray-700 shadow-md transition-all duration-300 hover:border-red-600 hover:shadow-red-600/20">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-xl font-bold text-red-500">{clip.headline}</h3>
        <span className="bg-red-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
          {clip.start} - {clip.end}
        </span>
      </div>
      
      <p className="text-gray-300 mb-4">{clip.caption}</p>

      <div className="space-y-3 text-sm">
        <div className="flex items-start gap-3">
          <SubtitleIcon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
          <div>
            <span className="font-semibold text-gray-400">On-Screen Text:</span>
            <p className="text-gray-300 italic">"{clip.on_screen_text}"</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <FilmIcon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
          <div>
            <span className="font-semibold text-gray-400">B-Roll Notes:</span>
            <p className="text-gray-300">{clip.broll_notes}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClipCard;
