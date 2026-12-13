import type { Locale } from "@/lib/siteConfig";
import type { LocaleDictionary } from "./types";
import { enDictionary, EN_ONLY_AUDIT_CHANGELOG } from "./en";
import { hiDictionary } from "./hi";

export function getDictionary(locale: Locale): LocaleDictionary {
  return locale === "hi" ? hiDictionary : enDictionary;
}

export { EN_ONLY_AUDIT_CHANGELOG };
export type { LocaleDictionary };
