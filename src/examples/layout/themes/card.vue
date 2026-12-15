<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface ContactDto {
    name: string;
    email: string;
    phone: string;
  }

  const api: FormApi<ContactDto> = {
    rows: [
      {
        theme: "Card",
        options: { variant: "outlined", rounded: "lg" }, // v-card props
        title: "Contact",
        input: [
          {
            name: { options: { label: "First name", prependIcon: "mdi-account" }, validation: "required" },
            _responsive: { sm: 12, md: 6 },
          },
          {
            email: {
              options: { label: "Email", prependIcon: "mdi-email", default: "support@ianic.gr" },
              validation: "required|email",
              tooltip: { text: "We reply within a day" },
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            phone: { options: { label: "Phone", prependIcon: "mdi-phone" } },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Send", color: "primary", rounded: true, prependIcon: "mdi-send" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="theme-card-example" :api="api" />
</template>
