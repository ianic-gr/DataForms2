<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface TermsDto {
    terms: string[];
    newsletter: string[];
  }

  const api: FormApi<TermsDto> = {
    rows: [
      {
        input: [
          {
            terms: {
              type: "checkBoxes",
              options: {
                label: "Terms & conditions",
                items: [
                  { label: "I accept the terms of service", value: "tos" },
                  { label: "I accept the privacy policy", value: "privacy" },
                ],
              },
              validation: "required",
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            newsletter: {
              type: "checkBoxes",
              // plain strings work too
              options: { label: "Newsletters", items: ["Weekly", "Monthly", "Releases"] },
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
  <DataForm id="checkboxes-example" :api="api" />
</template>
