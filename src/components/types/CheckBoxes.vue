<script setup lang="ts">
  import type { AnyRecord, OptionItem, InputConfig, InputOptions, InputEvents } from "@/types";
  import { useFieldType } from "@/composables/useFieldType";
  import { useOptionFieldType } from "@/composables/useOptionFieldType";
  import { useField } from "vee-validate";
  import { deepEqual } from "@/utils/deepEqual";

  defineOptions({ inheritAttrs: false });

  interface Props {
    input?: InputConfig;
    inputKey?: string;
    options?: InputOptions;
    formId: string;
    events?: InputEvents;
    theme?: string;
  }

  const props = withDefaults(defineProps<Props>(), {
    input: () => ({}),
    inputKey: "",
    options: () => ({}),
    events: () => ({}),
    theme: "Plain",
  });

  const { field: fieldValue } = useFieldType(props);

  const { value: fieldModel, errorMessage } = useField(props.inputKey, props.input.readOnly ? "" : props.input.validation, {
    initialValue: props.options.default,
  });

  const { optionLabel, optionValue } = useOptionFieldType();

  const fieldReturn = defineModel<unknown>("return");

  const rowTheme = inject<Ref<string> | undefined>("dataformsRowTheme", undefined);

  const currentTheme = computed(() => props.options.theme ?? rowTheme?.value ?? props.theme);
  const checkboxItems = computed(() => props.options.items || []);

  const labelFor = (value: unknown) => {
    const selected = checkboxItems.value.find((item: OptionItem) => deepEqual(optionValue(item), value));
    return selected ? optionLabel(selected) : value;
  };

  const toReturnValue = (v: unknown) => (Array.isArray(v) ? v.map((item) => labelFor(item)) : labelFor(v));

  watch(
    fieldValue,
    (v) => {
      if (v === null) return;

      const returnValue = toReturnValue(v);

      if (deepEqual(v, fieldModel.value) && deepEqual(returnValue, fieldReturn.value)) return;

      fieldModel.value = v;
      fieldReturn.value = returnValue;
    },
    { immediate: true }
  );
</script>

<template>
  <div>
    <p v-if="currentTheme !== 'Fluid'">
      {{ options.label || "" }}
      <slot name="append" />
    </p>
    <v-checkbox
      v-for="(checkb, i) in checkboxItems"
      :key="i"
      v-model="fieldValue"
      v-bind="{ ...$attrs, ...(options as AnyRecord) }"
      :error-messages="errorMessage"
      :label="optionLabel(checkb)"
      :value="optionValue(checkb)"
      v-on="events"
    >
      <template v-for="(inputSlot, inputSlotKey) in input.itemSlots" :key="inputSlotKey" #[inputSlot.slot]="slotProps">
        <slot :name="inputSlot.template" v-bind="slotProps" />
      </template>
    </v-checkbox>
  </div>
</template>
