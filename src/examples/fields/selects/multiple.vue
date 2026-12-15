<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface SkillsDto {
    skills: string[];
  }

  const api: FormApi<SkillsDto> = {
    rows: [
      {
        input: [
          {
            skills: {
              type: "selects",
              options: {
                label: "Skills",
                multiple: true, // adds a "Select All" item
                chips: true,
                closableChips: true,
                default: ["vue"],
                items: [
                  { title: "Vue", value: "vue" },
                  { title: "Vuetify", value: "vuetify" },
                  { title: "TypeScript", value: "ts" },
                  { title: "Pinia", value: "pinia" },
                ],
              },
              validation: "required",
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
  <DataForm id="select-multiple-example" :api="api" />
</template>
