<script setup lang="ts">
  import MarkdownPreview from "@uivjs/vue-markdown-preview";
  import { copyText } from "@/docs/utils";

  interface Props {
    code: string;
    /** Prism language: html, vue, ts, js, bash, json, scss… */
    lang?: string;
    /** Optional file name shown in the header. */
    title?: string;
    maxHeight?: string | number;
    /** Render without the rounded border (inside an example card). */
    flat?: boolean;
  }

  const props = withDefaults(defineProps<Props>(), {
    lang: "ts",
    title: undefined,
    maxHeight: undefined,
    flat: false,
  });

  const copied = ref(false);

  // A fence longer than any backtick run in the code keeps it literal.
  const source = computed(() => {
    const longestRun = Math.max(2, ...(props.code.match(/`+/g) ?? []).map((run) => run.length));
    const fence = "`".repeat(longestRun + 1);

    return `${fence}${props.lang}\n${props.code.trim()}\n${fence}`;
  });

  const copy = async () => {
    copied.value = await copyText(props.code.trim());
    setTimeout(() => (copied.value = false), 1500);
  };
</script>

<template>
  <div class="docs-code" :class="{ 'docs-code--flat': flat }">
    <div v-if="title" class="docs-code__title text-body-small">
      <v-icon icon="mdi-file-code-outline" size="14" class="me-1" />
      {{ title }}
    </div>

    <v-tooltip :text="copied ? 'Copied!' : 'Copy'" location="start">
      <template #activator="{ props: tooltipProps }">
        <v-btn
          v-bind="tooltipProps"
          class="docs-code__copy"
          :icon="copied ? 'mdi-check' : 'mdi-content-copy'"
          size="small"
          density="comfortable"
          variant="text"
          @click="copy"
        />
      </template>
    </v-tooltip>

    <div class="docs-code__body" :style="{ maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight }">
      <MarkdownPreview :source="source" />
    </div>
  </div>
</template>
