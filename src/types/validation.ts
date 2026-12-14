/** A vee-validate rule set: a rule string (`"required|email"`) or a rules object. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Validation = string | Record<string, any>;

/** A node walked by `getValidations` while collecting the rules of nested fields. */
export interface ValidatableObject {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
  validation?: Validation;
  readOnly?: boolean;
  _parentKey?: string;
}
