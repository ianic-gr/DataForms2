<script setup lang="ts">
import type { PropType } from "vue";
import type { Column } from "@/types";

const props = defineProps({
  items: {
    type: Array as PropType<Column[]>,
    default: () => [],
  },
  formId: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <div v-for="(item, i) in props.items" :key="i">
    <SubLayoutInputErrorsItem :item="item" />
  </div>
</template>
