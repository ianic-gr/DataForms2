<script setup lang="ts">
  import type { AnyRecord, InputConfig, InputOptions, InputEvents } from "@/types";
  import { useFieldType } from "@/composables/useFieldType";
  import { useField } from "vee-validate";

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

  const fieldReturn = defineModel<string>("return");

  // `return` holds a comma-separated list of file names
  const fileNames = (v: unknown) => {
    if (v === null || v === undefined) return "";
    return (Array.isArray(v) ? v : [v])
      .map((item: { name?: string } | null) => item?.name ?? "")
      .filter(Boolean)
      .join(", ");
  };

  watch(
    fieldValue,
    (v) => {
      if (v === null) return;

      const names = fileNames(v);

      if (v === fieldModel.value && names === fieldReturn.value) return;

      fieldModel.value = v;
      fieldReturn.value = names;
    },
    { immediate: true }
  );
</script>

<template>
  <div>
    <v-file-input
      v-model="fieldValue"
      v-bind="{ ...$attrs, ...(options as AnyRecord) }"
      :error-messages="errorMessage"
      v-on="events"
      @click="() => events?.onClick?.()"
    >
      <template v-for="(inputSlot, inputSlotKey) in input.itemSlots" :key="inputSlotKey" #[inputSlot.slot]="slotProps">
        <slot :name="inputSlot.template" v-bind="slotProps" />
      </template>
    </v-file-input>
  </div>
</template>
