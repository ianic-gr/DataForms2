<script setup lang="ts">
import type { Column } from "@/types";

interface Props {
  items?: Column[];
  formId: string;
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
});
</script>

<template>
  <div v-for="(item, i) in props.items" :key="i">
    <SubLayoutInputErrorsItem :item="item" />
  </div>
</template>
