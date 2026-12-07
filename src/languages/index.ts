import es from "./es.json";
import en from "./en.json";
import zhTW from "./zh-TW.json";
import catalogEn from "./catalog/en.json";
import catalogZhTW from "./catalog/zh-TW.json";

export const languages = { es, en, "zh-TW": zhTW } as const;
export type LanguageKey = keyof typeof languages;
export type TranslationKeys = keyof typeof es;

export const catalogLanguages: Partial<
  Record<LanguageKey, Record<string, string>>
> = { en: catalogEn, "zh-TW": catalogZhTW };

export { es, en, zhTW };
