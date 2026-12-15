<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface SignupDto {
    username: string;
    email: string;
    age: number;
    zip: string;
    apiKey: string;
    roles: string[];
  }

  const api: FormApi<SignupDto> = {
    rows: [
      {
        input: [
          {
            // rules are combined with "|", arguments follow ":"
            username: { options: { label: "Username" }, validation: "required|alpha_dash|min:3|max:16" },
            email: { options: { label: "Email" }, validation: "required|email" },
            _responsive: { md: 6 },
          },
          {
            age: { type: "numberInput", options: { label: "Age" }, validation: "required|between:18,99" },
            zip: { options: { label: "ZIP code" }, validation: { regex: /^\d{5}$/ } }, // object syntax
            _responsive: { md: 6 },
          },
          {
            apiKey: { options: { label: "API key (UUID)" }, validation: "uuid" }, // custom DataForms rule
            roles: {
              type: "selects",
              options: { label: "Roles", multiple: true, items: ["admin", "editor", "viewer"] },
              validation: "required|array",
            },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Create account", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="validation-example" :api="api" />
</template>
