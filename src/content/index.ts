import getLeaf from "@src/utils/leafs";
import en from "./en";
import pl from "./pl";
import type {
  Content,
  ContentType,
  Language,
  LanguageMethodParams,
  LanguagePath,
  LanguageValue,
} from "@src/content/types";

const content = { en, pl } as const satisfies ContentType;

const getContent = <T extends Language, P extends LanguagePath<T>>(
  language: T,
  path: P,
  ...args: LanguageMethodParams<P>
) => {
  const value = getLeaf<Content[T], P>(
    content[language],
    path,
  ) as LanguageValue;

  return typeof value === "function" ? value(...(args as never[])) : value;
};

export default getContent;
export { content };
