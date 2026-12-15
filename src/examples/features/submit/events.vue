<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface NewsletterDto {
    email: string;
    fail: boolean;
  }

  const form = ref();
  const events = ref<string[]>([]);
  const push = (text: string) => events.value.unshift(`${new Date().toLocaleTimeString()}  ${text}`);

  const api: FormApi<NewsletterDto> = {
    rows: [
      {
        input: [
          {
            email: { options: { label: "Email" }, validation: "required|email" },
            fail: { type: "switchButton", options: { label: "Make submit.click throw", color: "error" } },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Subscribe", color: "primary" },
      beforeSubmit: () => {
        push("submit.beforeSubmit()");
      },
      async click(fields) {
        push("submit.click() – saving…");
        form.value.setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 800));
        form.value.setLoading(false);
        if (fields.fail) throw new Error("Server error");
      },
    },
  };
</script>

<template>
  <DataForm
    id="events-example"
    ref="form"
    :api="api"
    @data-form-submit="push('@dataFormSubmit')"
    @data-form-submit-failed="push('@dataFormSubmitFailed')"
    @data-form-submit-success="(fields: NewsletterDto) => push(`@dataFormSubmitSuccess ${JSON.stringify(fields)}`)"
    @data-form-submit-with-errors="(error: unknown) => push(`@dataFormSubmitWithErrors ${error}`)"
  />

  <v-card variant="tonal" rounded="lg" class="mt-4">
    <v-card-title class="d-flex align-center text-title-medium">
      Events
      <v-spacer />
      <v-btn size="small" variant="text" @click="events = []">Clear</v-btn>
    </v-card-title>
    <v-card-text>
      <pre class="text-body-small">{{ events.length ? events.join("\n") : "Submit the form…" }}</pre>
    </v-card-text>
  </v-card>
</template>
