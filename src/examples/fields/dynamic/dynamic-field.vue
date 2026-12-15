<script setup lang="ts">
  import type { AliasTranslations, FormApi } from "@/types";
  import Alias from "@/components/examples/dynamic/alias/index.vue";

  interface ArticleDto {
    /** { en: "...", el: "..." }, filled by the custom component. */
    title: Partial<AliasTranslations>;
    slug: string;
  }

  const api: FormApi<ArticleDto> = {
    rows: [
      {
        input: [
          {
            title: {
              type: "dynamic",
              component: Alias, // any component with v-model support
              options: { label: "Title", default: { en: "", el: "" } }, // passed as props
              validation: "requiredAlias", // every translation must be filled in
            },
            slug: {
              options: { label: "Slug", prefix: "/blog/" },
              validation: "required",
            },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Publish", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="dynamic-field-example" :api="api" />
</template>
