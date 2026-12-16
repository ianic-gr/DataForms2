// Utilities
import { defineStore } from "pinia";
import { ref } from "vue";
import type { AddFormPayload, FieldPayload, FormErrorsPayload, FormState, InputConfig } from "@/types";

export const useDataformsStore = defineStore("dataforms", () => {
  const forms = ref<FormState[]>([]);

  const getForms = () => {
    return forms.value;
  };

  const getCurrentForm = (formId: string): FormState | undefined => {
    return forms.value.find((form) => {
      return form.id === formId;
    });
  };

  // The <DataForm> instance that registered each form id. Kept out of the reactive state.
  const owners = new Map<string, symbol>();

  const isFormValid = (formId: string) => {
    return getCurrentForm(formId)?.valid ?? false;
  };

  /**
   * Registers a form. With an `owner`, a form already registered under the same id by
   * another instance is replaced with fresh state (e.g. the next page's form mounting
   * before the previous one unmounts during a route transition).
   */
  const addForm = ({ form_id, locale, locale_strings, owner }: AddFormPayload) => {
    const formIndex = forms.value.findIndex((form) => form.id === form_id);

    if (formIndex !== -1 && (!owner || owners.get(form_id) === owner)) {
      return;
    }

    const state: FormState = {
      id: form_id,
      valid: false,
      fields: {},
      inputs: {},
      errors: {},
      locale,
      locale_strings,
      unsaved: false,
    };

    if (formIndex === -1) {
      forms.value.push(state);
    } else {
      forms.value[formIndex] = state;
    }

    if (owner) {
      owners.set(form_id, owner);
    } else {
      owners.delete(form_id);
    }
  };

  /** Removes a form. With an `owner`, only if that instance still owns the id. */
  const removeForm = (form_id: string, owner?: symbol) => {
    if (owner && owners.has(form_id) && owners.get(form_id) !== owner) {
      return;
    }

    const formIndex = forms.value.findIndex((form) => form.id === form_id);
    if (formIndex !== -1) {
      forms.value.splice(formIndex, 1);
    }
    owners.delete(form_id);
  };

  const makeFormValid = (formId: string) => {
    const form = getCurrentForm(formId);
    if (form) {
      form.valid = true;
    }
  };

  const makeFormInvalid = (formId: string) => {
    const form = getCurrentForm(formId);
    if (form) {
      form.valid = false;
    }
  };

  const setFormErrors = (payload: FormErrorsPayload) => {
    const form = getCurrentForm(payload.formId);
    if (form) {
      form.errors = payload.errors;
    }
  };

  const addInput = (formID: string, key: string, input: InputConfig) => {
    const form = getCurrentForm(formID);
    if (form) form.inputs[key] = input;
  };

  const addField = (appendFieldData: FieldPayload) => {
    updateData(appendFieldData);
  };

  const updateField = (appendFieldData: FieldPayload) => {
    updateData(appendFieldData, true);
  };

  const updateData = (appendFieldData: FieldPayload, unsaved = false) => {
    const form = getCurrentForm(appendFieldData.formId);
    if (!form) return;

    form.fields[appendFieldData.fieldName] = appendFieldData.fieldValue;

    if (unsaved) {
      form.unsaved = true;
    }
  };

  return {
    forms,
    getForms,
    getCurrentForm,
    isFormValid,
    addForm,
    removeForm,
    makeFormValid,
    makeFormInvalid,
    setFormErrors,
    addInput,
    addField,
    updateField,
  };
});

export type DataformsStore = ReturnType<typeof useDataformsStore>;
