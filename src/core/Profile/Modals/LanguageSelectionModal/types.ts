import type { Language } from "@src/content/types";

type LanguageSelectionModalProps = {
  visible: boolean;
  onClose: () => void;
  selectedLanguage: Language;
  onSelect: (lang: Language) => void;
};

export type { LanguageSelectionModalProps };
