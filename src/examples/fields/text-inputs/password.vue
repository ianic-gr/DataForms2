<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface PasswordDto {
    password: string;
    confirm_password: string;
  }

  const api: FormApi<PasswordDto> = {
    rows: [
      {
        input: [
          {
            password: {
              type: "password",
              options: { label: "Password", prependIcon: "mdi-lock" },
              validation: "required|min:6|max:18",
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            confirm_password: {
              type: "password",
              options: { label: "Confirm password", prependIcon: "mdi-lock-check" },
              // `confirmed:@password` compares with the `password` field
              validation: "required|confirmed:@password",
            },
            _responsive: { sm: 12, md: 6 },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Change password", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="password-example" :api="api" />
</template>
