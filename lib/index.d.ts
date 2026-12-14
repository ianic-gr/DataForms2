// lib/index.d.ts
import type { DefineComponent, Plugin, PublicProps, VNode } from "vue";
import type {
  Column,
  DataFormExposed,
  DataFormProps,
  DataformsPluginUserOptions,
  ExternalValidation,
  FormFields,
  RowTheme,
} from "./types/index.js";

export type * from "./types/index.js";

/** Registers `<DataForm>`, `<DataFormInput>` and `<DataFormInputErrors>` globally. */
declare const DataForms: Plugin<[DataformsPluginUserOptions?]>;
export default DataForms;

/** `<DataForm>` props, v-models and events. `T` is the form's DTO, inferred from `api`. */
export type DataFormComponentProps<T extends FormFields = FormFields> = DataFormProps<T> & {
  /** Initial values; after mount it is the form's own values object. */
  binder?: Partial<T>;
  "onUpdate:binder"?: (value: Partial<T>) => void;
  validation?: ExternalValidation<T>;
  "onUpdate:validation"?: (value: ExternalValidation<T>) => void;
  onDataFormSubmit?: () => void;
  onDataFormSubmitSuccess?: (fields: T) => void;
  onDataFormSubmitFailed?: () => void;
  onDataFormSubmitWithErrors?: (error: unknown) => void;
};

/** What `<DataForm>` exposes to Vue's template type-checker (same shape vue-tsc emits for generic SFCs). */
interface DataFormSetup<T extends FormFields> {
  props: PublicProps & DataFormComponentProps<T>;
  expose: (exposed: DataFormExposed) => void;
  attrs: Record<string, unknown>;
  slots: {
    /** Replaces the submit button; bind `submitProps` to your own `v-btn`. */
    buttons?: (props: { submitProps: Record<string, unknown> }) => VNode[];
    /** `row.slots` names and `itemSlots[].template` names. */
    [name: string]: ((props: any) => VNode[]) | undefined;
  };
  emit: ((event: "dataFormSubmit") => void) &
    ((event: "dataFormSubmitSuccess", fields: T) => void) &
    ((event: "dataFormSubmitFailed") => void) &
    ((event: "dataFormSubmitWithErrors", error: unknown) => void) &
    ((event: "update:binder", value: Partial<T>) => void) &
    ((event: "update:validation", value: ExternalValidation<T>) => void);
}

/** `<DataForm>`, generic over the form's DTO `T`, which is inferred from `api`. */
export type DataFormComponent = <T extends FormFields = FormFields>(
  props: DataFormSetup<T>["props"],
  ctx?: Pick<DataFormSetup<T>, "attrs" | "emit" | "slots">,
  expose?: DataFormSetup<T>["expose"],
  setup?: Promise<DataFormSetup<T>>,
) => VNode & { __ctx?: DataFormSetup<T> };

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
    DataForm: DataFormComponent;
    DataFormInput: DefineComponent<DataFormInputProps>;
    DataFormInputErrors: DefineComponent<DataFormInputErrorsProps>;
  }
}
