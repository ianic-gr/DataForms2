<script setup lang="ts">
  import { docsNavFlat, repoUrl } from "@/docs/nav";
  import { inlineMarkdown } from "@/docs/utils";

  /** The frame of a docs page: title, lead, content, "edit" link and previous / next navigation. */
  interface Props {
    title: string;
    /** Lead paragraph. Supports `code`, **bold** and [links](url). */
    description?: string;
    /** Chips under the title, e.g. the field `type`s covered by the page. */
    tags?: string[];
    /** File edited by the "Edit this page" link, relative to the repo root. Defaults to the page's .vue file. */
    editPath?: string;
  }

  const props = withDefaults(defineProps<Props>(), { description: undefined, tags: () => [], editPath: undefined });

  const route = useRoute();

  const index = computed(() => docsNavFlat.findIndex((item) => item.to === route.path));
  const previous = computed(() => (index.value > 0 ? docsNavFlat[index.value - 1] : undefined));
  const next = computed(() =>
    index.value !== -1 && index.value < docsNavFlat.length - 1 ? docsNavFlat[index.value + 1] : undefined
  );

  const editUrl = computed(() => {
    if (props.editPath) return `${repoUrl}/blob/main/${props.editPath}`;
    const path = route.path === "/" ? "/index" : route.path.replace(/\/$/, "");
    return `${repoUrl}/blob/main/src/pages${path}.vue`;
  });

  watchEffect(() => {
    document.title = `${props.title} — DataForms 2`;
  });
</script>

<template>
  <article class="docs-page">
    <header class="mb-6">
      <DocsHeading :level="1">{{ title }}</DocsHeading>

      <div v-if="tags.length" class="d-flex flex-wrap ga-2 mb-4">
        <v-chip
          v-for="tag in tags"
          :key="tag"
          size="small"
          color="primary"
          variant="tonal"
          label
          class="font-weight-medium docs-mono"
        >
          {{ tag }}
        </v-chip>
      </div>

      <!-- eslint-disable-next-line vue/no-v-html -->
      <p v-if="description" class="docs-lead docs-prose" v-html="inlineMarkdown(description)" />
    </header>

    <div class="docs-prose">
      <slot />
    </div>

    <v-divider class="mt-12 mb-6" />

    <div class="d-flex align-center text-body-medium mb-6">
      <a :href="editUrl" target="_blank" rel="noopener" class="docs-muted-link">
        <v-icon icon="mdi-pencil-outline" size="16" class="me-1" />
        Edit this page on GitHub
      </a>
    </div>

    <v-row density="compact" class="mb-8">
      <v-col cols="12" sm="6">
        <v-card v-if="previous" :to="previous.to" variant="outlined" rounded="lg" class="pa-4 h-100 docs-pager">
          <div class="text-body-small text-medium-emphasis">
            <v-icon icon="mdi-chevron-left" size="16" /> Previous
          </div>
          <div class="text-title-medium font-weight-medium text-primary">{{ previous.title }}</div>
          <div class="text-body-small text-medium-emphasis">{{ previous.group }}</div>
        </v-card>
      </v-col>
      <v-col cols="12" sm="6">
        <v-card v-if="next" :to="next.to" variant="outlined" rounded="lg" class="pa-4 h-100 text-end docs-pager">
          <div class="text-body-small text-medium-emphasis">
            Next <v-icon icon="mdi-chevron-right" size="16" />
          </div>
          <div class="text-title-medium font-weight-medium text-primary">{{ next.title }}</div>
          <div class="text-body-small text-medium-emphasis">{{ next.group }}</div>
        </v-card>
      </v-col>
    </v-row>
  </article>
</template>
