<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface TagsDto {
    tags: string[];
  }

  const api: FormApi<TagsDto> = {
    rows: [
      {
        input: [
          {
            tags: {
              type: "combobox",
              options: {
                label: "Tags",
                prependIcon: "mdi-tag-multiple",
                multiple: true,
                chips: true,
                hint: "Pick one or type your own and press Enter",
                persistentHint: true,
                items: ["vue", "vuetify", "forms"],
              },
            },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Submit", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="combobox-example" :api="api" />
</template>
