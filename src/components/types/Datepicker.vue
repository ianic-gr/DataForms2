<script setup lang="ts">
  import type { PropType } from "vue";
  import type { AnyRecord, InputConfig, InputOptions, InputEvents } from "@/types";
  import moment from "moment";
  import type { MomentInput } from "moment";
  import { useField } from "vee-validate";
  import { useDateTimeFieldType } from "@/composables/useDateTimeFieldType";

  const props = defineProps({
    input: {
      type: Object as PropType<InputConfig>,
      default: () => ({}),
    },
    inputKey: {
      type: String,
      default: "",
    },
    options: {
      type: Object as PropType<InputOptions>,
      default: () => ({}),
    },
    formId: {
      required: true,
      type: String,
    },
    events: {
      type: Object as PropType<InputEvents>,
      default: () => ({}),
    },
  });

  const { value: inputModel, errorMessage } = useField(props.inputKey, !props.input.readOnly ? props.input.validation : "", {
    initialValue: props.options.default,
  });

  const { field, date, formattedDate, dateFormat, displayFormat } = useDateTimeFieldType(props);

  const fieldReturn = defineModel<string>("return");

  const inputFormat = computed(() => dateFormat.value.toLowerCase());

  const formatDisplay = (value: unknown) => {
    const parsed = moment(value as MomentInput, dateFormat.value);
    return parsed.isValid() ? parsed.format(displayFormat.value) : "";
  };

  watch(
    field,
    (v) => {
      if (v === null) return;

      const formatted = formattedDate.value ?? "";

      if (formatted === fieldReturn.value && formatted === inputModel.value) return;

      inputModel.value = formatted;
      fieldReturn.value = formatted;
    },
    { immediate: true }
  );
</script>

<template>
  <div>
    <v-date-input
      v-model="date"
      v-bind="{ ...options?.datepicker, ...(options as AnyRecord) }"
      :display-format="formatDisplay"
      :input-format="inputFormat"
      :error-messages="errorMessage"
      v-on="events"
    >
      <template v-for="(inputSlot, inputSlotKey) in input.itemSlots" :key="inputSlotKey" #[inputSlot.slot]="slotProps">
        <slot :name="inputSlot.template" v-bind="slotProps" />
      </template>
    </v-date-input>
  </div>
</template>
