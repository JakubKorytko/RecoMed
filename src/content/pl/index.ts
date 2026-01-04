import termsOfService from "./termsOfService";
import type { LanguageType } from "@src/content/types";

const pl = {
  termsOfService,
} as const satisfies LanguageType;

export default pl;
