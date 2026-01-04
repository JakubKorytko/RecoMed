import React, { createContext, useContext, useState } from "react";
import getContent from "@src/content";
import type {
  Language,
  LanguageMethodParams,
  LanguagePath,
} from "@src/content/types";
import type { ReactNode } from "react";

interface ContentContextType {
  content: (path: LanguagePath) => string;
  language: Language;
  changeLanguage: (language: Language) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

interface ContentProviderProps {
  children: ReactNode;
}

const ContentProvider = ({ children }: ContentProviderProps) => {
  const [language, changeLanguage] = useState<Language>("en");

  const content = <T extends LanguagePath>(
    path: T,
    ...args: LanguageMethodParams<T>
  ) => getContent(language, path, ...args).trim();

  return (
    <ContentContext.Provider value={{ content, language, changeLanguage }}>
      {children}
    </ContentContext.Provider>
  );
};

const useContent = (): ContentContextType => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error("useContent must be used within a ContentProvider");
  }

  return context;
};

export default ContentProvider;

export { useContent };
