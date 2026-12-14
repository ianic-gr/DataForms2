<template>
  <v-card class="theme-card px-5 py-4" v-bind="row?.options">
    <v-card-text>
      <slot />
    </v-card-text>
  </v-card>
</template>

<script lang="ts">
import { defineComponent, type PropType } from "vue";
import type { FormRow, RowSet } from "@/types";

export default defineComponent({
  name: "ThemeCard",
  props: {
    row: {
      type: Object as PropType<RowSet | FormRow>,
      default: () => {},
    },
  },
});
</script>
