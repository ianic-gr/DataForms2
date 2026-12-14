<script setup lang="ts">
  import type { PropType } from "vue";
  import type { InputConfig, InputOptions, InputEvents } from "@/types";
  import DOMPurify from "dompurify";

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
    events: {
      type: Object as PropType<InputEvents>,
      default: () => ({}),
    },
  });

  const safeHtml = computed(() => (props.options.html ? DOMPurify.sanitize(props.options.html) : ""));
</script>

<template>
  <div>
    <div v-if="safeHtml" v-html="safeHtml" />
    <p v-else>
      {{ options.text }}
    </p>
  </div>
</template>
