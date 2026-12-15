<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface PasswordDto {
    password: string;
    confirm_password: string;
  }
  const result = ref<PasswordDto | null>(null);

  const api: FormApi<PasswordDto> = {
    rows: [
      {
        input: [
          {
            password: {
              type: "password",
              options: {
                label: "Password",
              },
              validation: "min:6|required|max:18",
            },
            confirm_password: {
              type: "password",
              options: {
                label: "Confirm Password",
              },
              validation: "min:6|required|max:18|confirmed:@password",
            },
          },
        ],
      },
    ],
    submit: {
      options: {
        text: "Submit",
        color: "primary",
      },
      click: (formData) => {
        console.log("FormData: ", formData);
        result.value = JSON.parse(JSON.stringify(formData));
      },
    },
  };
</script>

<template>
  <DataForm id="checks-radios" :api="api" />
  <div v-if="result" class="mt-4">
    <h3>Result:</h3>
    {{ result }}
  </div>
</template>
