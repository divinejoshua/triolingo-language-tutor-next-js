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
      <div className="bg-[#f5f5f5] rounded-2xl p-6 cursor-pointer transition-all duration-300 border border-[#e0e0e0] hover:border-black hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(0,0,0,0.1)] text-center">
        <div className="text-5xl mb-2">{language.flag}</div>
        <h3 className="text-xl font-bold mb-1 text-black">{language.name}</h3>
        <p className="text-[#666] italic mb-2">{language.greeting}</p>
        <span className="text-[#888] text-sm">
          {language.lessons.length} lessons
        </span>
      </div>
    </Link>
  );
}
