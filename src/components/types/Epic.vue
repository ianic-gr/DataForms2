<script setup lang="ts">
  import type { InputConfig, InputOptions, InputEvents } from "@/types";
  import DOMPurify from "dompurify";

  interface Props {
    input?: InputConfig;
    inputKey?: string;
    options?: InputOptions;
    events?: InputEvents;
  }

  const props = withDefaults(defineProps<Props>(), {
    input: () => ({}),
    inputKey: "",
    options: () => ({}),
    events: () => ({}),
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
