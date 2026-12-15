<script setup lang="ts">
  import type { FormApi } from "@/types";

  // Optional: the form's DTO. Field names, defaults and the submitted data are type-checked against it.
  interface ContactDto {
    name: string;
    email: string;
    deadline: "normal" | "now";
    comments: string;
  }

  const result = ref<ContactDto | null>(null);

  const api: FormApi<ContactDto> = {
    rows: [
      {
        title: "Contact us",
        input: [
          {
            name: {
              options: { label: "First name", prependIcon: "mdi-account", clearable: true },
              validation: "required",
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            email: {
              options: { label: "Email", prependIcon: "mdi-email" },
              validation: "required|email",
            },
            _responsive: { sm: 12, md: 6 },
          },
        ],
      },
      {
        input: [
          {
            deadline: {
              type: "selects",
              options: {
                label: "When do you need this project?",
                items: [
                  { title: "In 1 – 2 months", value: "normal" },
                  { title: "Now!", value: "now" },
                ],
              },
              validation: "required",
            },
            comments: {
              type: "textArea",
              options: { label: "Tell us your thoughts" },
            },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Send", color: "primary", prependIcon: "mdi-send" },
      click(formData) {
        result.value = { ...formData };
      },
    },
  };
</script>

<template>
  <DataForm id="quick-start" :api="api" />

  <v-alert v-if="result" class="mt-4" type="success" variant="tonal" title="Submitted">
    <pre class="text-body-small">{{ result }}</pre>
  </v-alert>
</template>
