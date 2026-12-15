<script setup lang="ts">
  import type { ExternalValidation, FormApi } from "@/types";

  interface RegisterDto {
    username: string;
    email: string;
  }

  const form = ref();
  const validation = ref<ExternalValidation<RegisterDto>>({});
  let serverErrors: ExternalValidation<RegisterDto> = {};

  // A fake API that rejects some values
  const save = (fields: RegisterDto) =>
    new Promise<void>((resolve, reject) =>
      setTimeout(() => {
        const errors: ExternalValidation<RegisterDto> = {};
        if (fields.username === "admin") errors.username = "This username is taken";
        if (fields.email.endsWith("@example.com")) errors.email = "Disposable emails are not allowed";
        Object.keys(errors).length ? reject(errors) : resolve();
      }, 600)
    );

  const api: FormApi<RegisterDto> = {
    rows: [
      {
        input: [
          {
            username: { options: { label: "Username", default: "admin" }, validation: "required" },
            email: { options: { label: "Email", default: "me@example.com" }, validation: "required|email" },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Register", color: "primary" },
      beforeSubmit() {
        // runs on every submit (and validateOnly): replace the external errors in place
        for (const key in validation.value) delete validation.value[key as keyof RegisterDto];
        Object.assign(validation.value, serverErrors);
        serverErrors = {};
      },
      async click(fields) {
        form.value.setLoading(true);
        try {
          await save(fields);
        } catch (errors) {
          serverErrors = errors as ExternalValidation<RegisterDto>;
          await form.value.validateOnly(); // show them on the fields
        } finally {
          form.value.setLoading(false);
        }
      },
    },
  };
</script>

<template>
  <DataForm id="server-errors-example" ref="form" v-model:validation="validation" :api="api" />
</template>
