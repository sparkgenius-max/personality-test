'use client';

import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { Globe } from 'lucide-react';
import type { Language } from '@/lib/translations';

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = (): void => {
    const newLanguage: Language = language === 'en' ? 'id' : 'en';
    setLanguage(newLanguage);
  };

  const getLanguageLabel = (): string => {
    return language === 'en' ? 'ID' : 'EN';
  };

  const getLanguageFullName = (): string => {
    return language === 'en' ? 'Indonesian' : 'English';
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="border-blue-200 hover:bg-blue-50 flex items-center gap-2"
      title={`Switch to ${getLanguageFullName()}`}
    >
      <Globe className="w-4 h-4" />
      <span className="font-medium">{getLanguageLabel()}</span>
    </Button>
  );
}