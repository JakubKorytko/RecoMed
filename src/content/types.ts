import type { content } from "@src/content/index";
import type en from "@src/content/en";
import type { LeafPath, LeafValue } from "@src/utils/leafs/types";

type LanguageMethod = (...args: never[]) => string;

type LanguageValue = string | LanguageMethod;

type EnglishType = {
  [key: string]: LanguageValue | EnglishType;
};

type Content = typeof content;

type Language = keyof Content;

type LiteralToPrimitive<T extends EnglishType | LanguageValue> = {
  [K in keyof T]: T[K] extends LanguageMethod
    ? T[K]
    : T[K] extends EnglishType
      ? LiteralToPrimitive<T[K]>
      : string;
};

type LanguageType = LiteralToPrimitive<typeof en>;

type ContentType = Record<string, LanguageType>;

type EnglishLanguagePath = LeafPath<Content["en"]>;

type LanguagePath<T extends Language = "en"> = Extract<
  LeafPath<Content[T]>,
  EnglishLanguagePath
>;

type LanguageMethodParams<T extends LanguagePath> =
  LeafValue<Content["en"], T> extends (...args: infer P) => string
    ? P
    : never[];

export type {
  EnglishType,
  LanguageType,
  Language,
  ContentType,
  Content,
  LanguageValue,
  LanguagePath,
  LanguageMethodParams,
};
