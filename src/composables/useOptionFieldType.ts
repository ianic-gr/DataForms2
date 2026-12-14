import type { OptionItem } from "@/types";

export function useOptionFieldType() {
  const optionLabel = (item: OptionItem) => {
    let label: unknown = item;

    if (typeof item === "object" && item !== null && !Array.isArray(item)) {
      if ("text" in item) {
        label = item.text;
      }

      if ("label" in item) {
        label = item.label;
      }
    }

    // Primitive items are rendered as-is; Vuetify stringifies them.
    return label as string;
  };

  const optionValue = (item: OptionItem) => {
    return typeof item === "object" && item !== null && !Array.isArray(item)
      ? item.value
      : item;
  };

  return { optionLabel, optionValue };
}
