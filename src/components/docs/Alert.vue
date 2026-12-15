<script setup lang="ts">
  /** A callout in the style of the Vuetify docs. */
  interface Props {
    type?: "info" | "tip" | "warning" | "error" | "success";
    title?: string;
  }

  const props = withDefaults(defineProps<Props>(), { type: "info", title: undefined });

  const config = computed(
    () =>
      ({
        info: { color: "info", icon: "mdi-information-outline" },
        tip: { color: "primary", icon: "mdi-lightbulb-on-outline" },
        success: { color: "success", icon: "mdi-check-circle-outline" },
        warning: { color: "warning", icon: "mdi-alert-outline" },
        error: { color: "error", icon: "mdi-alert-octagon-outline" },
      })[props.type]
  );
</script>

<template>
  <v-alert
    class="docs-alert my-4"
    :color="config.color"
    :icon="config.icon"
    :title="title"
    border="start"
    variant="tonal"
    density="comfortable"
  >
    <div class="docs-prose text-body-medium">
      <slot />
    </div>
  </v-alert>
</template>
