<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface SignupDto {
    intro: never;
    disclaimer: never;
    email: string;
  }

  const api: FormApi<SignupDto> = {
    rows: [
      {
        input: [
          {
            intro: {
              type: "epic",
              // `text` is rendered as plain text: tags are shown literally
              options: { text: "Plain text: <b>not bold</b>. Use it for user-provided strings." },
            },
            disclaimer: {
              type: "epic",
              // `html` is sanitised with DOMPurify, then rendered
              options: {
                html: `
                  <h3>Before you sign up</h3>
                  <p>We only send <b>one email per month</b>. <a href="#">Read the privacy policy</a>.</p>
                `,
              },
            },
            email: {
              options: { label: "Email", prependIcon: "mdi-email" },
              validation: "required|email",
            },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Sign up", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="epic-example" :api="api" />
</template>
