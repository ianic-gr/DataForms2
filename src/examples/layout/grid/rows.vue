<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface AccountDto {
    username: string;
    email: string;
    bio: string;
  }

  const api: FormApi<AccountDto> = {
    rows: [
      {
        title: "Account",
        input: [{ username: { options: { label: "Username" } }, email: { options: { label: "Email" } } }],
      },
      {
        title: "Profile",
        theme: "Card", // a row can have its own theme; `options` become the v-card props
        options: { variant: "tonal", color: "primary", rounded: "lg" },
        input: [{ bio: { type: "textArea", options: { label: "Bio", rows: 2 } } }],
      },
    ],
    submit: {
      options: { text: "Save", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="rows-example" :api="api" />
</template>
