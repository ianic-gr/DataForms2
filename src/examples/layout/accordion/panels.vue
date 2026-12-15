<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface ProjectDto {
    name: string;
    owner: string;
    target: number;
    expenses: number;
    notes: string;
  }

  const api: FormApi<ProjectDto> = {
    rows: [
      {
        accordion: {
          options: { variant: "accordion" }, // v-expansion-panels props
          items: [
            {
              title: "Project",
              input: [
                { name: { options: { label: "Name" }, validation: "required" }, _responsive: { md: 6 } },
                { owner: { options: { label: "Owner" }, validation: "required" }, _responsive: { md: 6 } },
              ],
            },
            {
              title: "Budget",
              input: [
                { target: { type: "numberInput", options: { label: "Target" } }, _responsive: { md: 6 } },
                {
                  expenses: { type: "numberInput", options: { label: "Expenses" }, validation: "required" },
                  _responsive: { md: 6 },
                },
              ],
            },
            {
              title: "Notes",
              input: [{ notes: { type: "textArea", options: { label: "Notes", rows: 2 } } }],
            },
          ],
        },
      },
    ],
    submit: {
      options: { text: "Save", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="accordion-example" :api="api" />
</template>
