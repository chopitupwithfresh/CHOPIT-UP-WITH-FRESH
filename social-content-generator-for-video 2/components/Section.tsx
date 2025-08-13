
import React from 'react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, children }) => {
  return (
    <section className="bg-gray-800/50 rounded-lg p-6 shadow-lg border border-gray-700">
      <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-600">{title}</h2>
      {children}
    </section>
  );
};

export default Section;
