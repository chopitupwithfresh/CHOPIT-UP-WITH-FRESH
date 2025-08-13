
import React from 'react';
import { BoxingGloveIcon } from './IconComponents';

const Header: React.FC = () => {
  return (
    <header className="text-center py-4 border-b-2 border-red-600">
      <div className="flex justify-center items-center gap-4">
        <BoxingGloveIcon className="w-12 h-12 text-red-600 transform -scale-x-100" />
        <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                Joan Guzmán: The Untold Story
            </h1>
            <p className="mt-2 text-lg text-gray-400">
                Generated Content & Social Media Package
            </p>
        </div>
        <BoxingGloveIcon className="w-12 h-12 text-red-600" />
      </div>
    </header>
  );
};

export default Header;
