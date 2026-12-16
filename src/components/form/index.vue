<script setup lang="ts" generic="T extends FormFields = FormFields">
  import { ref, onMounted, watch, provide, onBeforeUnmount, nextTick, computed } from "vue";
  import { useDataformsStore } from "@/stores/dataFormsStore";
  import { useSlotsPrepare } from "@/composables/useSlotsPrepare";
  import { defineRule, useForm, configure } from "vee-validate";
  import { all } from "@vee-validate/rules";
  import { localize } from "@vee-validate/i18n";
  import deepClone from "@/utils/deepClone";
  import type {
    DataFormEmits,
    DataFormEventDetail,
    DataFormExposed,
    DataFormProps,
    ExternalValidation,
    FormErrors,
    FormFields,
    FormRow,
    FormState,
  } from "@/types";
  import { defu } from "defu";
  import { useI18n } from "vue-i18n";

  // `T` is the form's DTO, inferred from `api` (e.g. `FormApi<ContactDto>`).
  // The binder may start partial (e.g. `{}`); after mount it holds every field.
  const binder = defineModel<Partial<T>>("binder", { default: () => ({}) });
  const validation = defineModel<ExternalValidation<T>>("validation", {
    default: () => ({}),
  });

  const props = withDefaults(defineProps<DataFormProps<T>>(), {
    locale: "en",
    localeStrings: () => ({}),
    options: () => ({}),
    veeValidateConfig: () => ({}),
  });

  const emit = defineEmits<DataFormEmits<T>>();

  const { t } = useI18n();

  // Form String Rules
  Object.entries(all).forEach(([name, rule]) => {
    defineRule(name, rule);
  });

  defineRule("uuid", (value: string) => {
    if (!value || !value.length) {
      return true;
    }

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(value) || t("$dataforms.validation.uuidRequired");
  });

  defineRule("array", (value: unknown) => {
    return Array.isArray(value) || t("$dataforms.validation.arrayRequired");
  });

  defineRule("requiredAlias", (value: Record<string, Record<string, string>>) => {
    if (!value || typeof value !== "object") return t("$dataforms.validation.requiredAlias");

    const hasEmpty = Object.values(value)
      .flatMap((nested) => Object.values(nested))
      .some((v) => !v?.trim());

    return hasEmpty ? t("$dataforms.validation.requiredAlias") : true;
  });

  const dataformsStore = useDataformsStore();
  const { getApiSlots } = useSlotsPrepare();

  const { getCurrentForm, addForm, removeForm, makeFormValid, makeFormInvalid, setFormErrors } = dataformsStore;

  // Identifies this instance in the store, so that unmounting another <DataForm> with the
  // same id (e.g. during a route transition) cannot remove this form's state.
  const formOwner = Symbol(props.id);

  const vFormRef = ref<{ $el: HTMLElement } | null>(null);
  const loading = ref(false);
  const submitOK = ref(false);
  const initFormValues = ref<FormFields>();

  const submitEvent = new Event("dataFormSubmit");
  const submitSuccessEvent = new CustomEvent<DataFormEventDetail>("dataFormSubmitSuccess", {
    detail: { formID: props.id },
  });
  const submitFailedEvent = new CustomEvent<DataFormEventDetail>("dataFormSubmitFailed", {
    detail: { formID: props.id },
  });

  // The form is registered in the store in onMounted, before any of the code below reads it.
  // The row components render any DTO, so they work on untyped rows.
  const rows = computed(() => props.api.rows as FormRow[]);

  const theForm = computed(() => getCurrentForm(props.id) as FormState);
  const formOptions = computed(() => {
    const defaultOptions = {
      submitReadonlyFields: true,
      leaveAlertWhenDataChanges: true,
    };

    return defu(props.options, defaultOptions);
  });

  const initFormValuesFn = async () => {
    await nextTick();

    if (!initFormValues.value) {
      initFormValues.value = deepClone(theForm.value.fields ?? {});
    }
  };

  const leaveAlertWhenDataChanges = (event: BeforeUnloadEvent) => {
    if (!formOptions.value.leaveAlertWhenDataChanges) return;

    if (JSON.stringify(initFormValues.value) !== JSON.stringify(theForm.value.fields) && !submitOK.value) {
      event.preventDefault();
      event.returnValue = "";
    }
  };

  const setLoading = (value: boolean) => {
    loading.value = value;
  };

  const changeLeaf = (leaf: number) => {
    document.dispatchEvent(new CustomEvent("changeLeaf", { detail: { leaf } }));
  };

  const scrollToError = () => {
    const vFormEL = vFormRef.value?.$el;
    // The first field with an error, in page order.
    const el = vFormEL?.querySelector(".v-input--error");

    if (el) {
      const yOffset = -200;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const { handleSubmit, setFieldError, errors, validateField } = useForm();

  const submit: DataFormExposed["submit"] = async (softSubmit = false, forceSubmitSuccess = false) => {
    let validateStatus = false;
    submitOK.value = false;
    makeFormInvalid(props.id);

    if (props.api.submit?.beforeSubmit) {
      await props.api.submit.beforeSubmit(theForm.value.fields as T);
    }

    setFormErrors({
      formId: props.id,
      errors: {},
    });

    document.dispatchEvent(submitEvent);
    emit("dataFormSubmit");

    if (forceSubmitSuccess) {
      submitSuccess();
      return;
    }

    await handleSubmit(
      async () => {
        const validationErrors = Object.entries(validation.value)
          .filter(([, value]) => value !== null)
          .reduce<Record<string, string>>((acc, [key, value]) => {
            acc[key] = value as string;
            return acc;
          }, {});

        if (Object.keys(validationErrors).length) {
          Object.entries(validationErrors).forEach(([field, error]) => {
            setFieldError(field, error);
          });

          submitErrors(validationErrors);
          return;
        }

        validateStatus = true;

        if (softSubmit) return;
        submitSuccess();
      },
      (validationErrors) => {
        submitErrors(validationErrors.errors);
      }
    )();

    return validateStatus;
  };

  const validateOnly = () => submit(true);

  const submitSuccess = async () => {
    const theForm = getCurrentForm(props.id);
    if (!theForm) return;

    const cleanedData: FormFields = Object.fromEntries(
      Object.entries(theForm.fields).filter(([key]) => !theForm.inputs[key]?.readOnly)
    );

    const fields = formOptions.value.submitReadonlyFields ? theForm.fields : cleanedData;

    makeFormValid(props.id);
    submitOK.value = true;

    try {
      if (props.api.submit) {
        await props.api.submit.click(fields as T);
      }

      document.dispatchEvent(submitSuccessEvent);
      emit("dataFormSubmitSuccess", fields as T);

      theForm.unsaved = false;
    } catch (error) {
      emit("dataFormSubmitWithErrors", error);
    }
  };

  const submitErrors = (errors: FormErrors) => {
    setFormErrors({
      formId: props.id,
      errors,
    });

    document.dispatchEvent(submitFailedEvent);
    emit("dataFormSubmitFailed");
    scrollToError();
  };

  const loadLocale = async (locale: string) => {
    try {
      const localeMap: Record<string, () => Promise<{ default: Record<string, unknown> }>> = {
        en: () => import("@vee-validate/i18n/dist/locale/en.json"),
        el: () => import("@vee-validate/i18n/dist/locale/el.json"),
        de: () => import("@vee-validate/i18n/dist/locale/de.json"),
        pt: () => import("@vee-validate/i18n/dist/locale/pt_BR.json"),
      };

      if (!localeMap[locale]) {
        console.warn(`Unsupported locale: ${locale}`);
        return;
      }

      const { default: localeMessages } = await localeMap[locale]();

      const fieldLabels: Record<string, string> = {};

      if (theForm.value?.inputs) {
        Object.entries(theForm.value.inputs).forEach(([key, input]) => {
          const label = input?.options?.label;
          if (label) {
            fieldLabels[key] = `${label} (${key})`;
          }
        });
      }

      configure(
        defu(props.veeValidateConfig, {
          generateMessage: localize({
            [locale]: {
              ...localeMessages,
              names: fieldLabels,
            },
          }),
        })
      );

      localize(locale);
    } catch (err) {
      console.warn(`Failed to load validation messages for locale: ${locale}`, err);
    }
  };

  // Follow `locale` changes without remounting: reload the validation messages and
  // regenerate the errors that are showing. External (`validation`) errors are left as set.
  watch(
    () => props.locale,
    async (locale) => {
      if (theForm.value) theForm.value.locale = locale;

      await loadLocale(locale);

      const external = validation.value as Record<string, string | null | undefined>;

      for (const field of Object.keys(errors.value)) {
        if (external[field] == null) validateField(field);
      }
    }
  );

  watch(theForm, async () => {
    await nextTick();
    initFormValuesFn();
  });

  onMounted(async () => {
    addForm({
      form_id: props.id,
      locale: props.locale,
      locale_strings: props.localeStrings,
      owner: formOwner,
    });

    await nextTick();

    theForm.value.fields = defu(binder.value, theForm.value.fields);
    binder.value = theForm.value.fields as T;

    loadLocale(props.locale);
    window.addEventListener("beforeunload", leaveAlertWhenDataChanges);
  });

  onBeforeUnmount(() => {
    window.removeEventListener("beforeunload", leaveAlertWhenDataChanges);
    removeForm(props.id, formOwner);
  });

  provide("dataformsStore", dataformsStore);

  const exposed: DataFormExposed = {
    setLoading,
    changeLeaf,
    submit,
    validateOnly,
  };

  defineExpose({
    ...exposed,
    dataformsStore,
  });
</script>

<template>
  <v-form ref="vFormRef" @submit.prevent="submit()">
    <transition-group name="form">
      <FormRow v-for="(row, i) in rows" :id="id" :key="i" :row="row" :loading="loading">
        <template
          v-for="(inputSlot, inputSlotKey) in getApiSlots(row)"
          :key="inputSlotKey"
          #[inputSlot.template]="slotProps"
        >
          <slot :name="inputSlot.template" v-bind="slotProps" />
        </template>
        <template #rowSlot>
          <v-col v-for="(slot, slotKey) in row.slots" :key="slotKey" cols="12">
            <slot :name="slot" />
          </v-col>
        </template>
      </FormRow>
    </transition-group>
    <v-row class="dataforms-actions-row">
      <v-col v-if="typeof api.submit === 'object' || $slots.buttons" class="d-flex align-center justify-end">
        <slot name="buttons" :submit-props="{ type: 'submit', class: 'ms-2', ...(api.submit?.options || {}) }" />
        <v-btn
          v-if="typeof api.submit === 'object' && !$slots.buttons"
          type="submit"
          class="ms-2"
          :loading="loading"
          v-bind="api.submit?.options || {}"
        />
      </v-col>
    </v-row>
  </v-form>
</template>
