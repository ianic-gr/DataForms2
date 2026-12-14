<script setup lang="ts">
import type { PropType } from "vue";
import type { Column, DataformsPluginOptions, InputConfig } from "@/types";
import { useField } from "vee-validate";

const dataformsPluginOptions = inject<DataformsPluginOptions>("dataformsPluginOptions");

const props = defineProps({
  item: {
    type: Object as PropType<Column>,
    required: true,
  },
});

const key = Object.keys(props.item)[0];
const itemValue = props.item[key] as InputConfig;

const field = useField(key, !itemValue.readOnly ? itemValue.validation : "");

onMounted(() => {
  if (itemValue.options?.default !== undefined) {
    field.value.value = itemValue.options.default;
  }
});
</script>

<template>
  <v-alert v-if="field.errorMessage.value" color="error" :icon="dataformsPluginOptions?.icons.alert" class="mb-4" border>
    {{ field.errorMessage.value }}
  </v-alert>
</template>
