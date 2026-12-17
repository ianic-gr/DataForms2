import type { AnyRecord } from "./common.js";
import type { FormApi } from "./api.js";
import type { FormFields } from "./fields.js";
import type { InputConfig } from "./input.js";

/** What vee-validate passes to `generateMessage`. */
export interface ValidationMessageContext {
  field: string;
  name: string;
  label?: string;
  value: unknown;
  form: Record<string, unknown>;
  rule?: {
    name: string;
    params?: Record<string, unknown> | unknown[];
  };
}

/**
 * The options of vee-validate's `configure()`. Written out rather than imported, so the published types don't need
 * vee-validate, which is bundled.
 */
export interface VeeValidateConfig {
  bails?: boolean;
  generateMessage?: (ctx: ValidationMessageContext) => string;
  validateOnInput?: boolean;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  validateOnModelUpdate?: boolean;
}

/** Validation errors keyed by field name. */
export type FormErrors = Record<string, string | string[] | undefined>;

/** `v-model:validation`: external errors checked on submit. Any non-null entry fails validation. */
export type ExternalValidation<T = FormFields> = Partial<Record<Extract<keyof T, string>, string | null>>;

/** The state of a mounted form, kept in the DataForms Pinia store. */
export interface FormState {
  id: string;
  valid: boolean;
  fields: FormFields;
  inputs: Record<string, InputConfig>;
  errors: FormErrors;
  locale?: string;
  locale_strings?: AnyRecord;
  /** Values changed since the last successful submit. */
  unsaved: boolean;
}

/** `options` prop of `<DataForm>`. */
export interface DataFormOptions {
  /** Include read-only fields in the submitted data. Default `true`. */
  submitReadonlyFields?: boolean;
  /** Warn before leaving the page when the form has unsaved changes. Default `true`. */
  leaveAlertWhenDataChanges?: boolean;
}

/** The locales of the built-in validation messages. */
export type DataFormLocale = "en" | "el" | "de" | "pt";

/** `<DataForm>` props. `T` is the form's DTO. */
export interface DataFormProps<T = FormFields> {
  /** Unique form id. Also used in generated CSS classes. */
  id: string;
  /** The form definition. */
  api: FormApi<T>;
  /** Default `"en"`. */
  locale?: DataFormLocale | (string & {});
  /** Stored with the form state for your own use. */
  localeStrings?: AnyRecord;
  options?: DataFormOptions;
  /** Merged into vee-validate's `configure()`. */
  veeValidateConfig?: VeeValidateConfig;
}

export interface DataFormEmits<T = FormFields> {
  /** Submit started (after `beforeSubmit`). */
  dataFormSubmit: [];
  /** Validation passed and `submit.click` resolved. */
  dataFormSubmitSuccess: [fields: T];
  /** Validation failed. */
  dataFormSubmitFailed: [];
  /** `submit.click` threw or rejected. */
  dataFormSubmitWithErrors: [error: unknown];
}

/** Methods exposed on a `<DataForm>` template ref. */
export interface DataFormExposed {
  /**
   * Run the submit flow. Resolves `true` when valid.
   * `softSubmit` validates only; `forceSubmitSuccess` skips validation and calls `submit.click`.
   */
  submit: (softSubmit?: boolean, forceSubmitSuccess?: boolean) => Promise<boolean | undefined>;
  /** Validate and show errors without calling `submit.click`. */
  validateOnly: () => Promise<boolean | undefined>;
  /** Disable all inputs and show the loading state on the submit button. */
  setLoading: (value: boolean) => void;
  /** Switch the open tab / accordion panel. */
  changeLeaf: (leaf: number) => void;
}

/** Store payloads. */
export interface AddFormPayload {
  form_id: string;
  locale?: string;
  locale_strings?: AnyRecord;
  /** Identifies the `<DataForm>` instance that registers the form; see `removeForm`. */
  owner?: symbol;
}

export interface FormErrorsPayload {
  formId: string;
  errors: FormErrors;
}

export interface FieldPayload {
  formId: string;
  fieldName: string;
  fieldValue: unknown;
}
