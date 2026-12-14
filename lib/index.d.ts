// lib/index.d.ts
import type { DefineComponent, Plugin } from "vue";
import type { Column, DataFormExposed, DataFormProps, DataformsPluginUserOptions, RowTheme } from "./types/index.js";

export type * from "./types/index.js";

/** Registers `<DataForm>`, `<DataFormInput>` and `<DataFormInputErrors>` globally. */
declare const DataForms: Plugin<[DataformsPluginUserOptions?]>;
export default DataForms;

export interface DataFormInputProps {
  formId: string;
  items?: Column[];
  theme?: RowTheme;
  loading?: boolean;
}

export interface DataFormInputErrorsProps {
  formId: string;
  items?: Column[];
}

declare module "vue" {
  interface GlobalComponents {
    DataForm: DefineComponent<DataFormProps, DataFormExposed>;
    DataFormInput: DefineComponent<DataFormInputProps>;
    DataFormInputErrors: DefineComponent<DataFormInputErrorsProps>;
  }
}
