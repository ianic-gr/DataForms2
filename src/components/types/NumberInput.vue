<script setup lang="ts">
  import type { AnyRecord, InputConfig, InputOptions, InputEvents } from "@/types";
  import { useFieldType } from "@/composables/useFieldType";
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

  const fieldReturn = defineModel<unknown>("return");

  watch(
    fieldValue,
    (v) => {
      if (v === null) return;
      if (deepEqual(v, fieldModel.value) && deepEqual(v, fieldReturn.value)) return;

      fieldModel.value = v;
      fieldReturn.value = v;
    },
    { immediate: true }
  );
</script>

<template>
  <div>
    <v-number-input
      v-model="fieldValue"
      v-bind="{ ...$attrs, ...(options as AnyRecord) }"
      :error-messages="errorMessage"
      v-on="events"
      @click="() => events?.onClick?.()"
    >
      <template v-for="(inputSlot, inputSlotKey) in input.itemSlots" :key="inputSlotKey" #[inputSlot.slot]="slotProps">
        <slot :name="inputSlot.template" v-bind="slotProps" />
      </template>

      <template v-if="$slots.append" #append>
        <slot name="append" />
      </template>
    </v-number-input>
  </div>
</template>
