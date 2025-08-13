
import React from 'react';
import type { Smartlink } from '../types';
import { LinkIcon, UserIcon } from './IconComponents';

interface SmartlinkPreviewProps {
  smartlink: Smartlink;
}

const SmartlinkPreview: React.FC<SmartlinkPreviewProps> = ({ smartlink }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-5 border border-gray-700 flex flex-col items-center text-center">
      <div className="w-20 h-20 rounded-full bg-red-600 mb-4 flex items-center justify-center">
        <img src="https://picsum.photos/seed/joan-guzman/80/80" alt="Guest" className="rounded-full" />
      </div>
      <h3 className="font-bold text-white text-lg">{smartlink.headline}</h3>
      <div className="flex items-center gap-2 mt-2 mb-4 text-gray-400 text-sm">
        <UserIcon className="w-4 h-4"/>
        <span>{smartlink.guest_bio}</span>
      </div>
      <div className="w-full space-y-3">
        {smartlink.ctas.map((cta, index) => (
          <a
            key={index}
            href={cta.url_placeholder}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 hover:bg-red-600"
          >
            <LinkIcon className="w-5 h-5"/>
            <span>{cta.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default SmartlinkPreview;
