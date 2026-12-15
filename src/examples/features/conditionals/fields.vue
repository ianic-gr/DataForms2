<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface ProjectDto {
    name: string;
    deadline: "normal" | "now";
    budget: string;
  }

  const api: FormApi<ProjectDto> = {
    rows: [
      {
        input: [
          {
            name: {
              options: { label: "First name", hint: "Try “Bob” or “John”", "persistent-hint": true },
            },
            _responsive: { md: 6 },
          },
          {
            deadline: {
              type: "selects",
              options: {
                label: "Deadline",
                default: "normal",
                items: [
                  { title: "In 1 – 2 months", value: "normal" },
                  { title: "Now!", value: "now" },
                ],
              },
            },
            _responsive: { md: 6 },
          },
          {
            budget: {
              options: { label: "Budget 💸" },
              validation: "required",
              // (name === "Bob" AND deadline === "now") OR name === "John"
              conditionals: [{ name: "Bob", deadline: "now" }, { name: "John" }],
            },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Send", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="conditional-fields-example" :api="api" />
</template>
