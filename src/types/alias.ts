import type { AnyRecord } from "./common.js";

export type AliasLanguages = "en" | "el" | "de" | "ro";

/** A text in every alias language. */
export type AliasTranslations = Record<AliasLanguages, string>;

export interface Alias {
  alias: AliasTranslations;
}

/** Props of the alias (translatable input) example component. */
export interface AliasInputProps {
  fieldProps?: AnyRecord;
}
