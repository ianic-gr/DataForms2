import type { Column, InputSet } from "@/types";

/** The fields of a column, without its `_` settings keys (e.g. `_responsive`). */
export function columnFields(col: Column): InputSet {
  const fields: InputSet = {};

  Object.keys(col).forEach((key) => {
    if (key.startsWith("_") || col[key] === undefined) return;
    fields[key] = col[key] as InputSet[string];
  });

  return fields;
}
