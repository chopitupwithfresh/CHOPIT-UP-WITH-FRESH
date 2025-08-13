
import React from 'react';
import type { Thumb } from '../types';
import { CameraIcon, PoseIcon, IdeaIcon } from './IconComponents';

interface ThumbnailIdeaCardProps {
  thumb: Thumb;
}

const ThumbnailIdeaCard: React.FC<ThumbnailIdeaCardProps> = ({ thumb }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 shadow-md">
      <div className="relative bg-gray-900 aspect-video flex items-center justify-center">
        {thumb.image_url ? (
          <img src={thumb.image_url} alt={thumb.concept} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <>
            <img src={`https://picsum.photos/seed/${thumb.overlay_text}/400/225`} alt={thumb.concept} className="absolute inset-0 w-full h-full object-cover opacity-30" />
            <p className="relative z-10 text-white text-2xl font-extrabold tracking-wider text-center p-4 uppercase" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>
              {thumb.overlay_text}
            </p>
          </>
        )}
      </div>
      <div className="p-4 space-y-3 text-sm">
        <div className="flex items-start gap-3">
            <IdeaIcon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0"/>
            <div>
                <span className="font-semibold text-gray-400">Concept:</span>
                <p className="text-gray-300">{thumb.concept}</p>
            </div>
        </div>
        <div className="flex items-start gap-3">
            <CameraIcon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0"/>
            <div>
                <span className="font-semibold text-gray-400">Shot List:</span>
                <p className="text-gray-300">{thumb.shot_list}</p>
            </div>
        </div>
        <div className="flex items-start gap-3">
            <PoseIcon className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0"/>
            <div>
                <span className="font-semibold text-gray-400">Pose:</span>
                <p className="text-gray-300">{thumb.pose}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ThumbnailIdeaCard;
