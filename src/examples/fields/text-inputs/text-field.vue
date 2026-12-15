<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface ProfileDto {
    name: string;
    email: string;
    website: string;
    nickname: string;
  }

  const api: FormApi<ProfileDto> = {
    rows: [
      {
        input: [
          {
            name: {
              // `options` are passed straight to <v-text-field> as props
              options: {
                label: "Full name",
                prependIcon: "mdi-account",
                clearable: true,
                hint: "As shown on your ID",
                "persistent-hint": true,
              },
              validation: "required",
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            email: {
              type: "textField", // the default type, may be omitted
              options: { label: "Email", prependIcon: "mdi-email", default: "support@ianic.gr" },
              validation: "required|email",
              tooltip: { text: "We never share your email", location: "bottom" },
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            website: {
              options: { label: "Website", prefix: "https://", prependIcon: "mdi-web" },
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            nickname: {
              options: { label: "Nickname", counter: 12, prependIcon: "mdi-at" },
              validation: "max:12",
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
  <DataForm id="text-field-example" :api="api" />
</template>
