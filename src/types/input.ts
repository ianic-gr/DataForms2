import type { Component } from "vue";
import type { AnyRecord } from "./common.js";
import type { GalleryFile } from "./fileUpload.js";

/** The built-in field types. Matching is case-insensitive, so `"FileInput"` works too. */
export type FieldType =
  | "textField"
  | "textArea"
  | "password"
  | "numberInput"
  | "selects"
  | "autocomplete"
  | "combobox"
  | "checkBoxes"
  | "radioButtons"
  | "switchButton"
  | "datepicker"
  | "dateTimePicker"
  | "fileInput"
  | "fileUpload"
  | "epic"
  | "dynamic";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type InputEventHandler<T = any> = (value?: T) => void;

/** Field callbacks. They are also bound with `v-on` to the underlying Vuetify component. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface InputEvents<T = any> {
  onSelect?: InputEventHandler<T>;
  onBlur?: InputEventHandler<T>;
  /** Fires on every value change. */
  onChange?: InputEventHandler<T>;
  onClick?: InputEventHandler<T>;
  onDelete?: InputEventHandler<T>;
  [event: string]: InputEventHandler<T> | undefined;
}

/** Forwards a slot of the Vuetify component (`slot`) to a named slot of `<DataForm>` (`template`). */
export interface InputSlot {
  slot: string;
  template: string;
}

/**
 * Show something only when the current form values match.
 * Conditions are OR-ed across the array and AND-ed across the keys of each object:
 * `[{ a: 1, b: 2 }, { c: 3 }]` → `(a === 1 && b === 2) || c === 3`.
 * When the field value is an array, the condition passes if it includes the value.
 */
export type Conditionals = Array<Record<string, unknown>>;

/** A component rendered next to an input (`appendInner` / `appendOuter`). */
export interface InputAddon {
  component?: string | Component;
  /** Props for `component`. */
  options?: AnyRecord;
  text?: string;
  onClick?: (event: MouseEvent) => void;
}

/** An item of `selects` / `checkBoxes` / `radioButtons`: a primitive or `{ label | text | title, value }`. */
export type OptionItem = AnyRecord | string | number | boolean | null;

/**
 * `field.options`: passed straight to the Vuetify component as props,
 * plus the DataForms keys below.
 */
export interface InputOptions {
  /** Initial value of the field. */
  default?: unknown;
  /** Defaults to the field name; `false` hides it. */
  label?: string | false;
  items?: OptionItem[];
  /** `radioButtons` items (alias of `items`). */
  list?: OptionItem[];
  multiple?: boolean;
  returnObject?: boolean;
  itemValue?: string;
  prependIcon?: string;
  /** Datepickers: moment display format. */
  format?: string;
  /** Datepickers: moment format of the stored value. */
  returnFormat?: string;
  /** Datepickers: props for `v-date-picker`. `multiple: true | "range"` selects several dates. */
  datepicker?: { multiple?: boolean | "range"; [prop: string]: unknown };
  /** dateTimePicker: props for `v-time-picker`. */
  timepicker?: AnyRecord;
  /** fileUpload: accepted MIME types, e.g. `"image/*"`. */
  filterByType?: string;
  /** fileUpload: max size per file, in bytes. */
  maxFileSize?: number;
  /** epic: plain text content. */
  text?: string;
  /** epic: HTML content (sanitised with DOMPurify). */
  html?: string;
  /** Any other prop of the Vuetify component. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [prop: string]: any;
}

/** A field definition. */
export interface InputConfig {
  /** Default `"textField"`. */
  type?: FieldType | (string & {});
  options?: InputOptions;
  /** vee-validate rules, e.g. `"required|min:4"` or `{ mimes: ["image/*"] }`. */
  validation?: string | AnyRecord;
  /** Show the value as a read-only card. Validation is skipped. */
  readOnly?: boolean;
  /** `false` hides the field but keeps its value. */
  visible?: boolean;
  conditionals?: Conditionals;
  events?: InputEvents;
  itemSlots?: InputSlot[];
  /** Props for a `v-tooltip` on an info icon after the input. */
  tooltip?: AnyRecord;
  appendInner?: InputAddon;
  appendOuter?: InputAddon;
  /** `type: "dynamic"` only. */
  component?: Component;
  /** `type: "fileUpload"` only: files already uploaded. */
  preview?: FilePreview | FilePreview[] | null;
  /** `type: "fileUpload"` only: called for each file the user removes. */
  onDelete?: (file: GalleryFile) => unknown;
}

/** A file already uploaded, shown in the `fileUpload` gallery. `file` is its URL. */
export interface FilePreview {
  id: string | number;
  file: string;
  [key: string]: unknown;
}

/** A set of fields keyed by field name. */
export type InputSet = Record<string, InputConfig>;

/** `v-col` breakpoint props of a column. */
export interface ResponsiveProps {
  cols?: number | string;
  sm?: number | string;
  md?: number | string;
  lg?: number | string;
  xl?: number | string;
  xxl?: number | string;
  offset?: number | string;
  order?: number | string;
  [prop: string]: number | string | boolean | undefined;
}

/**
 * A column: fields keyed by name. Keys starting with `_` are settings, not fields:
 * `_responsive` holds `v-col` breakpoint props.
 * (TypeScript cannot express "every key but `_responsive`", hence the union.)
 */
export type Column = Record<string, InputConfig | ResponsiveProps> & { _responsive?: ResponsiveProps };

/** Props shared by every field type component (components/types/*). */
export interface FieldTypeProps {
  input: InputConfig;
  inputKey: string;
  options: InputOptions;
  formId: string;
  events?: InputEvents;
}
