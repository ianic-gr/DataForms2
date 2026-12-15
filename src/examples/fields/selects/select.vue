<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface ProjectDto {
    deadline: "normal" | "now" | "yesterday";
    budget: { title: string; value: number };
  }

  const api: FormApi<ProjectDto> = {
    rows: [
      {
        input: [
          {
            deadline: {
              type: "selects",
              options: {
                label: "When do you need this project?",
                prependIcon: "mdi-clock-outline",
                items: [
                  { title: "In 1 – 2 months", value: "normal" },
                  { title: "Now!", value: "now" },
                  { title: "Yesterday!!!", value: "yesterday" },
                ],
              },
              validation: "required",
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            budget: {
              type: "selects",
              options: {
                label: "Budget",
                prependIcon: "mdi-cash",
                // store the whole item instead of its `value`
                returnObject: true,
                items: [
                  { title: "Up to 5k", value: 5000 },
                  { title: "Up to 20k", value: 20000 },
                ],
              },
            },
            _responsive: { sm: 12, md: 6 },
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
  <DataForm id="select-example" :api="api" />
</template>
