/**
 * Authoring types for field definitions.
 *
 * A field definition is a union keyed on `type`: each member's `options` are the props of the
 * Vuetify component that field type renders, plus the DataForms option keys.
 *
 * Every type takes the field's value type `V` and the form's DTO `T`, so that
 * `options.default`, the event handlers and `conditionals` are checked against them.
 */
import type { Component } from "vue";
import type {
  VAutocomplete,
  VCheckbox,
  VCombobox,
  VDateInput,
  VDatePicker,
  VFileInput,
  VFileUpload,
  VNumberInput,
  VRadioGroup,
  VSelect,
  VSwitch,
  VTextarea,
  VTextField,
  VTimePicker,
} from "vuetify/components";
import type { AnyRecord } from "./common.js";
import type { FilePreview, InputAddon, InputSlot, OptionItem, ResponsiveProps } from "./input.js";
import type { GalleryFile } from "./fileUpload.js";
import type { Validation } from "./validation.js";

/** The values of a form, keyed by field name. The default (untyped) DTO. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type FormFields = Record<string, any>;

/** `true` when `T` is an untyped record (e.g. the default `FormFields`) rather than a DTO. */
export type IsUntypedDto<T> = string extends keyof T ? true : false;

/** The field names of a DTO. */
export type FieldName<T> = Extract<keyof T, string>;

// ---------------------------------------------------------------------------
// Vuetify props
// ---------------------------------------------------------------------------

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ComponentConstructor = abstract new (...args: any) => any;

/** The props of a Vuetify component. */
export type VuetifyProps<C extends ComponentConstructor> = InstanceType<C>["$props"];

/** Props DataForms sets itself (value, errors) or redefines (`label`). */
type ManagedProps = "modelValue" | "onUpdate:modelValue" | "errorMessages" | "label";

/** DataForms option keys shared by every field type. */
export interface BaseFieldOptions<V> {
  /** Initial value of the field. */
  default?: V;
  /** Defaults to the field name; `false` hides it. */
  label?: string | false;
}

/** The props of Vuetify component `C`, plus the DataForms option keys. */
export type VuetifyFieldOptions<C extends ComponentConstructor, V> = Omit<VuetifyProps<C>, ManagedProps> &
  BaseFieldOptions<V>;

// ---------------------------------------------------------------------------
// Options per field type
// ---------------------------------------------------------------------------

/** Props of the `v-date-picker` inside date fields. `multiple: true | "range"` selects several dates. */
export type DatePickerOptions = Omit<VuetifyProps<typeof VDatePicker>, "modelValue" | "onUpdate:modelValue">;

/** Props of the `v-time-picker` of `dateTimePicker`. */
export type TimePickerOptions = Omit<VuetifyProps<typeof VTimePicker>, "modelValue" | "onUpdate:modelValue">;

interface DateFormatOptions {
  /** moment format the date is displayed in. */
  format?: string;
  /** moment format of the stored value. */
  returnFormat?: string;
}

export type TextFieldOptions<V = string> = VuetifyFieldOptions<typeof VTextField, V>;
export type TextAreaOptions<V = string> = VuetifyFieldOptions<typeof VTextarea, V>;
export type PasswordOptions<V = string> = VuetifyFieldOptions<typeof VTextField, V>;
export type NumberInputOptions<V = number> = VuetifyFieldOptions<typeof VNumberInput, V>;
export type SelectsOptions<V = unknown> = VuetifyFieldOptions<typeof VSelect, V>;
export type AutocompleteOptions<V = unknown> = VuetifyFieldOptions<typeof VAutocomplete, V>;
export type ComboboxOptions<V = unknown> = VuetifyFieldOptions<typeof VCombobox, V>;
export type SwitchButtonOptions<V = boolean> = VuetifyFieldOptions<typeof VSwitch, V>;
export type FileInputOptions<V = File | File[]> = VuetifyFieldOptions<typeof VFileInput, V>;

/** Props of each `v-checkbox`, plus the items to render. */
export type CheckBoxesOptions<V = unknown[]> = VuetifyFieldOptions<typeof VCheckbox, V> & {
  /** `["a", "b"]` or `[{ label | text, value }]`. */
  items?: OptionItem[];
};

/** Props of the `v-radio-group`, plus the radios to render. */
export type RadioButtonsOptions<V = unknown> = VuetifyFieldOptions<typeof VRadioGroup, V> & {
  /** `[{ label, value }]`. */
  list?: OptionItem[];
  /** Alias of `list`. */
  items?: OptionItem[];
};

/** Props of the `v-date-input`. */
export type DatepickerOptions<V = string | string[]> = VuetifyFieldOptions<typeof VDateInput, V> &
  DateFormatOptions & {
    datepicker?: DatePickerOptions;
  };

/** Props of the `v-text-field` that opens the date/time dialog. */
export type DateTimePickerOptions<V = string> = VuetifyFieldOptions<typeof VTextField, V> &
  DateFormatOptions & {
    datepicker?: DatePickerOptions;
    timepicker?: TimePickerOptions;
  };

/** Props of the `v-file-upload` drop zone. */
export type FileUploadOptions<V = File | File[]> = VuetifyFieldOptions<typeof VFileUpload, V> & {
  /** Accepted MIME types, e.g. `"image/*"`. */
  filterByType?: string;
  /** Max size per file, in bytes. */
  maxFileSize?: number;
};

/** Static content; not an input. */
export interface EpicOptions extends BaseFieldOptions<never> {
  /** Plain text content. */
  text?: string;
  /** HTML content, sanitised with DOMPurify. */
  html?: string;
}

/** Props of your component. */
export type DynamicOptions<V = unknown> = BaseFieldOptions<V> & AnyRecord;

// ---------------------------------------------------------------------------
// Field definitions
// ---------------------------------------------------------------------------

/** Field callbacks, also bound with `v-on` to the Vuetify component. */
export type FieldEvents<V = unknown> = {
  onSelect?(value?: V): void;
  onBlur?(value?: V): void;
  /** Fires on every value change. */
  onChange?(value?: V): void;
  onClick?(value?: V): void;
  onDelete?(value?: V): void;
};

/** An element of `T` if it is an array, else `T`. */
type ElementOf<T> = T extends readonly (infer E)[] ? E : T;

/**
 * Show something only when the form values match.
 * OR across the array, AND across the keys of each object:
 * `[{ a: 1, b: 2 }, { c: 3 }]` → `(a === 1 && b === 2) || c === 3`.
 * For array fields, the condition passes when the array includes the value.
 */
export type FieldConditionals<T = FormFields> =
  IsUntypedDto<T> extends true ? Array<Record<string, unknown>> : Array<{ [K in FieldName<T>]?: ElementOf<T[K]> }>;

/** Keys every field type accepts. */
export interface BaseField<V = unknown, T = FormFields> {
  /** vee-validate rules, e.g. `"required|min:4"` or `{ mimes: ["image/*"] }`. */
  validation?: Validation;
  /** Show the value as a read-only card. Validation is skipped. */
  readOnly?: boolean;
  /** `false` hides the field but keeps its value. */
  visible?: boolean;
  conditionals?: FieldConditionals<T>;
  events?: FieldEvents<V>;
  itemSlots?: InputSlot[];
  /** Props for a `v-tooltip` on an info icon after the input. */
  tooltip?: AnyRecord;
  /** Ignored when `tooltip` is set. */
  appendInner?: InputAddon;
  appendOuter?: InputAddon;
}

/** A field type name. Matching is case-insensitive, so `"fileInput"`, `"FileInput"` and `"fileinput"` all work. */
export type FieldTypeName<K extends string> = K | Capitalize<K> | Lowercase<K>;

type Field<K extends string, O, V, T> = BaseField<V, T> & { type: FieldTypeName<K>; options?: O };

/**
 * A field definition. Its `type` selects the Vuetify props accepted in `options`.
 * `V` is the field's value type, `T` the form's DTO.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type FieldDefinition<V = any, T = FormFields> =
  | (BaseField<V, T> & { type?: FieldTypeName<"textField">; options?: TextFieldOptions<V> })
  | Field<"textArea", TextAreaOptions<V>, V, T>
  | Field<"password", PasswordOptions<V>, V, T>
  | Field<"numberInput", NumberInputOptions<V>, V, T>
  | Field<"selects", SelectsOptions<V>, V, T>
  | Field<"autocomplete", AutocompleteOptions<V>, V, T>
  | Field<"combobox", ComboboxOptions<V>, V, T>
  | Field<"checkBoxes", CheckBoxesOptions<V>, V, T>
  | Field<"radioButtons", RadioButtonsOptions<V>, V, T>
  | Field<"switchButton", SwitchButtonOptions<V>, V, T>
  | Field<"datepicker", DatepickerOptions<V>, V, T>
  | Field<"dateTimePicker", DateTimePickerOptions<V>, V, T>
  | Field<"fileInput", FileInputOptions<V>, V, T>
  | (Field<"fileUpload", FileUploadOptions<V>, V, T> & {
      /** Files already uploaded. */
      preview?: FilePreview | FilePreview[] | null;
      /** Called for each file the user removes. */
      onDelete?(file: GalleryFile): unknown;
    })
  | Field<"epic", EpicOptions, V, T>
  | (Field<"dynamic", DynamicOptions<V>, V, T> & {
      /** Your component; it receives `v-model`, `error-messages` and `options` as props. */
      component: Component;
    });

/**
 * A column: fields keyed by name, plus `_responsive` `v-col` breakpoint props.
 * With a DTO, the keys must be its field names and each field is typed with its value.
 * Without one, values may be `undefined`: when columns with different keys are inferred
 * (e.g. returned from `computed`), TypeScript adds the missing keys as `key?: undefined`.
 */
export type FieldColumn<T = FormFields> =
  IsUntypedDto<T> extends true
    ? // eslint-disable-next-line @typescript-eslint/no-explicit-any
      Record<string, FieldDefinition<any, T> | ResponsiveProps | undefined> & { _responsive?: ResponsiveProps }
    : { [K in FieldName<T>]?: FieldDefinition<T[K], T> } & { _responsive?: ResponsiveProps };
