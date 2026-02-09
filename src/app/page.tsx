'use client';

import Navbar from '@/components/Navbar';
import LanguageCard from '@/components/LanguageCard';
import { languageData, languageKeys } from '@/data/languages';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-[#58cc02] to-[#1cb0f6] bg-clip-text text-transparent">
            Learn African Languages
          </h1>
          <p className="text-[#777] text-lg">
            Master Yoruba, Igbo, Hausa, Bini, Eka, and Esan through fun, bite-sized lessons
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {languageKeys.map((key) => (
            <LanguageCard
              key={key}
              languageKey={key}
              language={languageData[key]}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
