'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Language, Translations } from '@/lib/translations';
import { translations } from '@/lib/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  isLoading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  // Initialize with false to prevent hydration mismatch
  const [mounted, setMounted] = useState<boolean>(false);
  const [language, setLanguage] = useState<Language>('en');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Handle mounting and localStorage loading
  useEffect(() => {
    setMounted(true);
    
    // Only access localStorage after component is mounted
    try {
      const savedLanguage = localStorage.getItem('preferred-language') as Language;
      if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'id')) {
        setLanguage(savedLanguage);
      }
    } catch (error) {
      console.warn('Failed to load saved language preference:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save language to localStorage when changed
  const handleSetLanguage = (lang: Language): void => {
    setLanguage(lang);
    if (mounted) {
      try {
        localStorage.setItem('preferred-language', lang);
      } catch (error) {
        console.warn('Failed to save language preference:', error);
      }
    }
  };

  // Show loading state until mounted and language is loaded
  if (!mounted || isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const value: LanguageContextType = {
    language,
    setLanguage: handleSetLanguage,
    t: translations[language],
    isLoading: false
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}