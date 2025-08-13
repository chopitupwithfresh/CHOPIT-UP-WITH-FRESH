
import React from 'react';
import { contentPackageData } from './data';
import type { ContentPackage } from './types';
import Header from './components/Header';
import Section from './components/Section';
import TitleSuggestions from './components/TitleSuggestions';
import HookSuggestions from './components/HookSuggestions';
import ClipCard from './components/ClipCard';
import ThumbnailIdeaCard from './components/ThumbnailIdeaCard';
import Description from './components/Description';
import SocialCaptions from './components/SocialCaptions';
import Quotes from './components/Quotes';
import NewsletterPreview from './components/NewsletterPreview';
import SmartlinkPreview from './components/SmartlinkPreview';

const App: React.FC = () => {
  const data: ContentPackage = contentPackageData;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-screen-2xl mx-auto">
        <Header />

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
          {/* Left Column */}
          <div className="lg:col-span-3 space-y-8">
            <Section title="YouTube Titles">
              <TitleSuggestions titles={data.titles} />
            </Section>
            <Section title="Viral Hooks">
              <HookSuggestions hooks={data.hooks} />
            </Section>
            <Section title="Key Quotes">
              <Quotes quotes={data.quotes} />
            </Section>
          </div>

          {/* Center Column */}
          <div className="lg:col-span-6 space-y-8">
            <Section title="Short-Form Clips">
              <div className="space-y-6">
                {data.clips.map((clip, index) => (
                  <ClipCard key={index} clip={clip} />
                ))}
              </div>
            </Section>
            <Section title="YouTube Description & Chapters">
              <Description description={data.description} />
            </Section>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-3 space-y-8">
            <Section title="Thumbnail Ideas">
              <div className="space-y-6">
                {data.thumbs.map((thumb, index) => (
                  <ThumbnailIdeaCard key={index} thumb={thumb} />
                ))}
              </div>
            </Section>
            <Section title="Social Media Captions">
              <SocialCaptions captions={data.captions} />
            </Section>
            <Section title="Newsletter Preview">
              <NewsletterPreview newsletter={data.newsletter} />
            </Section>
            <Section title="Smart Link Preview">
                <SmartlinkPreview smartlink={data.smartlink} />
            </Section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
