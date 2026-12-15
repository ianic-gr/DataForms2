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

  const isFormValid = (formId: string) => {
    const { valid } = forms.value.find((form) => {
      return form.id === formId;
    })!;

    return valid;
  };

  const addForm = ({ form_id, locale, locale_strings }: AddFormPayload) => {
    const formExists = forms.value.some((form) => form.id === form_id);

    if (formExists) return;

    forms.value.push({
      id: form_id,
      valid: false,
      fields: {},
      inputs: {},
      errors: {},
      locale,
      locale_strings,
      unsaved: false,
    });
  };

  const removeForm = (form_id: string) => {
    const formIndex = forms.value.findIndex((form) => form.id === form_id);
    if (formIndex !== -1) {
      forms.value.splice(formIndex, 1);
    }
  };

  const makeFormValid = (formId: string) => {
    forms.value.find((form) => {
      return form.id === formId;
    })!.valid = true;
  };

  const makeFormInvalid = (formId: string) => {
    forms.value.find((form) => {
      return form.id === formId;
    })!.valid = false;
  };

  const setFormErrors = (payload: FormErrorsPayload) => {
    forms.value.find((form) => {
      return form.id === payload.formId;
    })!.errors = payload.errors;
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
