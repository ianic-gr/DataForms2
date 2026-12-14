import type { Component } from "vue";
import type { AnyRecord, MaybePromise } from "./common.js";
import type { Column, Conditionals } from "./input.js";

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
export interface DynamicBlock {
  component: string | Component;
  /** Fields rendered by the component; used to jump to the tab that has errors. */
  fields?: Column[];
  [prop: string]: unknown;
}

/** A titled `v-card` of fields inside a tab or accordion item. */
export interface InputGroup {
  title?: string;
  /** `v-card` props. */
  options?: AnyRecord;
  input?: Column[];
  dynamic?: DynamicBlock;
}

/** A tab or accordion panel. */
export interface SubLayoutItem {
  title?: string;
  input?: Column[];
  inputGroups?: InputGroup[];
  dynamic?: DynamicBlock;
}

export interface TabsOptions {
  /** Toolbar title above the tabs; no toolbar when empty. */
  header?: string | null;
  /** Default `"primary"`. */
  color?: string;
  /** Default `false` (vertical tabs). */
  horizontal?: boolean;
  /** `v-toolbar` props. */
  toolbar?: AnyRecord;
  [prop: string]: unknown;
}

export interface SubLayout<O = AnyRecord> {
  options?: O;
  items: SubLayoutItem[];
}

/**
 * A themed set of columns inside a row.
 * Rows usually give their columns directly in `input`; set-based rows give a list of these instead.
 */
export interface RowSet {
  title?: FormRow["title"];
  theme?: RowTheme;
  themeComp?: Component;
  set: Column[];
  options?: AnyRecord;
  hidden?: boolean;
}

export interface FormRow {
  /** The columns of the row, or a list of themed sets of columns. */
  input?: Column[] | RowSet[];
  title?: string | RowTitleComponent;
  /** Default `"Plain"`. */
  theme?: RowTheme;
  /** Props for the theme wrapper (e.g. `v-card` props for `"Card"`). */
  options?: AnyRecord;
  conditionals?: Conditionals;
  /** Names of `<DataForm>` slots to render in this row. */
  slots?: string[];
  tabs?: SubLayout<TabsOptions>;
  accordion?: SubLayout;
  dynamic?: DynamicBlock;
}

/** The values of a form, keyed by field name. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type FormFields = Record<string, any>;

export interface SubmitConfig {
  /** Props for the submit `v-btn`; use `text` for its label. */
  options?: AnyRecord;
  /** Runs before validation, e.g. to set external errors through `v-model:validation`. */
  beforeSubmit?: (fields: FormFields) => MaybePromise<void>;
  /** Runs after successful validation. If it throws, `dataFormSubmitWithErrors` is emitted. */
  click: (fields: FormFields) => MaybePromise<unknown>;
}

/** The `api` prop of `<DataForm>`: the form definition. */
export interface FormApi {
  rows: FormRow[];
  submit?: SubmitConfig;
}
