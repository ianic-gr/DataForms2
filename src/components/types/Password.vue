<script setup lang="ts">
  import type { PropType } from "vue";
  import type { AnyRecord, DataformsPluginOptions, InputConfig, InputOptions, InputEvents } from "@/types";
  import { useFieldType } from "@/composables/useFieldType";
  import { useField } from "vee-validate";
  import { deepEqual } from "@/utils/deepEqual";

  defineOptions({ inheritAttrs: false });

  const dataformsPluginOptions = inject<DataformsPluginOptions>("dataformsPluginOptions");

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

  const { field: fieldValue } = useFieldType(props);

  const { value: fieldModel, errorMessage } = useField(props.inputKey, !props.input.readOnly ? props.input.validation : "", {
    initialValue: props.options.default,
  });

  const showPassword = ref(false);

  const fieldType = computed(() => (showPassword.value ? "text" : "password"));

  const fieldIcon = computed(() =>
    showPassword.value ? dataformsPluginOptions?.icons.eye : dataformsPluginOptions?.icons.eyeOff
  );

  const fieldReturn = defineModel<string>("return");

  const mask = (v: unknown) => "*".repeat(String(v ?? "").length);

  watch(
    fieldValue,
    (v) => {
      if (v === null) return;

      const masked = mask(v);

      if (deepEqual(v, fieldModel.value) && masked === fieldReturn.value) return;

      fieldModel.value = v;
      fieldReturn.value = masked;
    },
    { immediate: true }
  );
</script>

<template>
  <div>
    <v-text-field
      v-model="fieldValue"
      v-bind="{ ...$attrs, ...(options as AnyRecord) }"
      :append-inner-icon="fieldIcon"
      :type="fieldType"
      :error-messages="errorMessage"
      @click:append-inner="showPassword = !showPassword"
      @click="() => events?.onClick?.()"
    >
      <template v-for="(inputSlot, inputSlotKey) in input.itemSlots" :key="inputSlotKey" #[inputSlot.slot]="slotProps">
        <slot :name="inputSlot.template" v-bind="slotProps" />
      </template>

      <template v-if="$slots.append" #append>
        <slot name="append" />
      </template>
    </v-text-field>
  </div>
</template>
