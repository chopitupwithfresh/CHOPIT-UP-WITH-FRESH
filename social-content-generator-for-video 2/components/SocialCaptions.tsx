
import React from 'react';
import type { CaptionSet } from '../types';
import { InstagramIcon, TikTokIcon, LinkedInIcon } from './IconComponents';
import CopyableListItem from './CopyableListItem';

interface SocialCaptionsProps {
  captions: CaptionSet;
}

const SocialCaptions: React.FC<SocialCaptionsProps> = ({ captions }) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-2">
          <InstagramIcon className="w-6 h-6" />
          <span>Instagram</span>
        </h3>
        <ul className="space-y-3">
          {captions.instagram.map((caption, index) => (
            <CopyableListItem key={`ig-${index}`} text={caption} />
          ))}
        </ul>
      </div>
      <div className="border-t border-gray-700 pt-6">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-2">
          <TikTokIcon className="w-6 h-6" />
          <span>TikTok</span>
        </h3>
        <ul className="space-y-3">
          {captions.tiktok.map((caption, index) => (
            <CopyableListItem key={`tt-${index}`} text={caption} />
          ))}
        </ul>
      </div>
      <div className="border-t border-gray-700 pt-6">
        <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-2">
          <LinkedInIcon className="w-6 h-6" />
          <span>LinkedIn</span>
        </h3>
        <ul className="space-y-3">
          {captions.linkedin.map((caption, index) => (
            <CopyableListItem key={`li-${index}`} text={caption} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SocialCaptions;
