import React, { createContext, useContext, useState } from 'react';
import { getContent, getGroupContent, getMeta } from '@src/content';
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
  locale: Intl.LocalesArgument;
  changeLanguage: (language: Language) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

interface ContentProviderProps {
  children: ReactNode;
}

const ContentProvider = ({ children }: ContentProviderProps) => {
  const [language, changeLanguage] = useState<Language>('en');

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
