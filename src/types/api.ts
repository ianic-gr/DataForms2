import type { Component } from "vue";
import type { AnyRecord, MaybePromise } from "./common.js";
import type { FieldColumn, FieldConditionals, FormFields } from "./fields.js";
import type { VToolbarProps } from "vuetify/types";

/**
 * The form definition types. Each takes the form's DTO `T`:
 * with a DTO, field names, default values, event values, conditionals and the
 * submitted fields are all checked against it. Without one, any field name is accepted.
 *
 * @example
 * interface ContactDto { name: string; age: number; newsletter: boolean }
 * const api: FormApi<ContactDto> = { rows: [{ input: [{ name: { validation: "required" } }] }] };
 */

/** Visual theme of a row. */
export type RowTheme = "Plain" | "Fluid" | "Breeze" | "Card";

/** A custom component rendered as a row title, with `bind` as its props. */
export interface RowTitleComponent {
  component: string | Component;
  bind?: AnyRecord;
}

/**
 * A custom component rendered as a block in a row or a tab/accordion item.
 * It receives `id` (the form id), `fields`, `active` (in tabs) and the other keys as props.
 */
export interface DynamicBlock<T = FormFields> {
  component: string | Component;
  /** Fields rendered by the component; used to jump to the tab that has errors. */
  fields?: FieldColumn<T>[];
  [prop: string]: unknown;
}

/** A titled `v-card` of fields inside a tab or accordion item. */
export interface InputGroup<T = FormFields> {
  title?: string;
  /** `v-card` props. */
  options?: AnyRecord;
  input?: FieldColumn<T>[];
  dynamic?: DynamicBlock<T>;
}

/** A tab or accordion panel. */
export interface SubLayoutItem<T = FormFields> {
  title?: string;
  input?: FieldColumn<T>[];
  inputGroups?: InputGroup<T>[];
  dynamic?: DynamicBlock<T>;
}

export interface TabsOptions {
  /** Toolbar title above the tabs; no toolbar when empty. */
  header?: string | null;
  /** Default `"primary"`. */
  color?: string;
  /** Default `false` (vertical tabs). */
  horizontal?: boolean;
  /** `v-toolbar` props. */
  toolbar?: VToolbarProps;
  [prop: string]: unknown;
}

export interface SubLayout<O = AnyRecord, T = FormFields> {
  options?: O;
  items: SubLayoutItem<T>[];
}

/**
 * A themed set of columns inside a row.
 * Rows usually give their columns directly in `input`; set-based rows give a list of these instead.
 */
export interface RowSet<T = FormFields> {
  title?: FormRow<T>["title"];
  theme?: RowTheme;
  themeComp?: Component;
  set: FieldColumn<T>[];
  options?: AnyRecord;
  hidden?: boolean;
}

export interface FormRow<T = FormFields> {
  /** The columns of the row, or a list of themed sets of columns. */
  input?: RowSet<T>[] | FieldColumn<T>[];
  title?: string | RowTitleComponent;
  /** Default `"Plain"`. */
  theme?: RowTheme;
  /** Props for the theme wrapper (e.g. `v-card` props for `"Card"`). */
  options?: AnyRecord;
  conditionals?: FieldConditionals<T>;
  /** Names of `<DataForm>` slots to render in this row. */
  slots?: string[];
  tabs?: SubLayout<TabsOptions, T>;
  accordion?: SubLayout<AnyRecord, T>;
  dynamic?: DynamicBlock<T>;
}

export interface SubmitConfig<T = FormFields> {
  /** Props for the submit `v-btn`; use `text` for its label. */
  options?: AnyRecord;
  /** Runs before validation, e.g. to set external errors through `v-model:validation`. */
  beforeSubmit?(fields: T): MaybePromise<void>;
  /**
   * Runs after successful validation. If it throws, `dataFormSubmitWithErrors` is emitted.
   * With `options.submitReadonlyFields: false`, read-only fields are left out of `fields`.
   */
  click(fields: T): MaybePromise<unknown>;
}

/** The `api` prop of `<DataForm>`: the form definition, optionally typed with the form's DTO. */
export interface FormApi<T = FormFields> {
  rows: FormRow<T>[];
  submit?: SubmitConfig<T>;
}
