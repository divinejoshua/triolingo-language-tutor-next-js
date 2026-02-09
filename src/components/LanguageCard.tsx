'use client';

import Link from 'next/link';
import { Language } from '@/types';

interface LanguageCardProps {
  languageKey: string;
  language: Language;
}

export default function LanguageCard({ languageKey, language }: LanguageCardProps) {
  return (
    <Link href={`/learn/${languageKey}`}>
      <div className="bg-[#223843] rounded-2xl p-6 cursor-pointer transition-all duration-300 border-2 border-transparent hover:border-[#58cc02] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(88,204,2,0.2)] text-center">
        <div className="text-5xl mb-2">{language.flag}</div>
        <h3 className="text-xl font-bold mb-1">{language.name}</h3>
        <p className="text-[#58cc02] italic mb-2">{language.greeting}</p>
        <span className="text-[#777] text-sm">
          {language.lessons.length} lessons
        </span>
      </div>
    </Link>
  );
}
