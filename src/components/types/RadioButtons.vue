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
  }

  const props = withDefaults(defineProps<Props>(), {
    input: () => ({}),
    inputKey: "",
    options: () => ({}),
    events: () => ({}),
  });

  const { field: fieldValue } = useFieldType(props);

  const { value: fieldModel, errorMessage } = useField(props.inputKey, !props.input.readOnly ? props.input.validation : "", {
    initialValue: props.options.default,
  });

  const { optionLabel, optionValue } = useOptionFieldType();

  const fieldReturn = defineModel<unknown>("return");

  const radioItems = computed(() => props.options.list || props.options.items || []);

  watch(
    fieldValue,
    (v) => {
      if (v === null) return;

      const selected = radioItems.value.find((item: OptionItem) => deepEqual(optionValue(item), v));
      const returnValue = selected ? optionLabel(selected) : v;

      if (deepEqual(v, fieldModel.value) && deepEqual(returnValue, fieldReturn.value)) return;

      fieldModel.value = v;
      fieldReturn.value = returnValue;
    },
    { immediate: true }
  );
</script>

<template>
  <div>
    <v-radio-group v-model="fieldValue" v-bind="{ ...$attrs, ...(options as AnyRecord) }" :error-messages="errorMessage">
      <v-radio v-for="(radio, i) in radioItems" :key="i" :label="optionLabel(radio)" :value="optionValue(radio)" />
    </v-radio-group>
  </div>
</template>
