import React, { createContext, useContext, useEffect, useState } from 'react';
import { getContent, getGroupContent } from '@src/content';
import { getMeta } from '@src/content/meta';
import Storage from '@src/Storage';
import type { Locale } from '@src/content/meta.types';
import type { Get } from 'type-fest';
import type {
  Language,
  ContentMethodParams,
  ContentPath,
  ContentGroupPath,
  ContentPrimitiveType,
} from '@src/content/types';
import type { ReactNode } from 'react';

interface ContentContextType {
  content: <T extends ContentPath>(
    path: T,
    ...args: ContentMethodParams<T>
  ) => string;
  contentGroup: <T extends ContentGroupPath>(
    path: T,
  ) => Get<ContentPrimitiveType, T>;
  language: Language;
  locale: Locale;
  changeLanguage: (language: Language) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

interface ContentProviderProps {
  children: ReactNode;
}

const ContentProvider = ({ children }: ContentProviderProps) => {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const loadLanguage = async () => {
      const storedLanguage = await Storage.getItem(Storage.keys.language);
      if (storedLanguage === 'en' || storedLanguage === 'pl') {
        setLanguage(storedLanguage);
      }
    };
    void loadLanguage();
  }, []);

  const changeLanguage = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    void Storage.setItem(Storage.keys.language, nextLanguage);
  };

  const content = <T extends ContentPath>(
    path: T,
    ...args: ContentMethodParams<T>
  ) => getContent(language, path, ...args).trim();

  const locale = getMeta(language).locale;

  const contentGroup = <T extends ContentGroupPath>(path: T) =>
    getGroupContent(language, path);

  return (
    <ContentContext.Provider
      value={{ content, contentGroup, language, locale, changeLanguage }}
    >
      {children}
    </ContentContext.Provider>
  );
};

const useContent = (): ContentContextType => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }

  return context;
};

export default ContentProvider;

export { useContent };
