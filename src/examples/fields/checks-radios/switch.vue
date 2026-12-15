<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface NotificationsDto {
    email: boolean;
    sms: boolean;
  }

  const api: FormApi<NotificationsDto> = {
    rows: [
      {
        input: [
          {
            email: {
              type: "switchButton",
              options: { label: "Email notifications", default: true, color: "primary", inset: true },
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            sms: {
              type: "switchButton",
              options: { label: "SMS notifications", color: "primary", inset: true },
            },
            _responsive: { sm: 12, md: 6 },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Save", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="switch-example" :api="api" />
</template>
