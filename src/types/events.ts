/** `event.detail` of the DataForms events dispatched on `document`. */
export interface DataFormEventDetail {
  formID: string;
}

export interface ChangeLeafEventDetail {
  leaf: number;
}

declare global {
  interface DocumentEventMap {
    dataFormSubmit: Event;
    dataFormSubmitSuccess: CustomEvent<DataFormEventDetail>;
    dataFormSubmitFailed: CustomEvent<DataFormEventDetail>;
    /** Listened by every mounted form: switches its open tab / accordion panel. */
    changeLeaf: CustomEvent<ChangeLeafEventDetail>;
  }
}
