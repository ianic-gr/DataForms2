<template>
  <div class="theme-plain" v-bind="row?.options">
    <slot />
  </div>
</template>

<script lang="ts">
import { defineComponent, type PropType } from "vue";
import type { FormRow, RowSet } from "@/types";

export default defineComponent({
  name: "ThemePlain",
  props: {
    row: {
      type: Object as PropType<RowSet | FormRow>,
      default: () => {},
    },
  },
});
</script>
