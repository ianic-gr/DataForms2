<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface FeedbackDto {
    comments: string;
  }

  const api: FormApi<FeedbackDto> = {
    rows: [
      {
        input: [
          {
            comments: {
              type: "textArea",
              options: {
                label: "Tell us your thoughts",
                counter: 200,
                autoGrow: true,
                rows: 3,
              },
              validation: "required|max:200",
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
  <DataForm id="text-area-example" :api="api" />
</template>
