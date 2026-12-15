<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface ProfileDto {
    id: string;
    email: string;
    name: string;
    phone: string;
  }

  const submitReadonlyFields = ref(false);
  const submitted = ref<Partial<ProfileDto> | null>(null);

  const api: FormApi<ProfileDto> = {
    rows: [
      {
        input: [
          {
            id: {
              readOnly: true,
              options: { label: "Customer ID", default: "C-10293", prependIcon: "mdi-identifier" },
            },
            email: {
              readOnly: true,
              options: { label: "Email", default: "support@ianic.gr", prependIcon: "mdi-email" },
              validation: "required|email", // skipped for read-only fields
            },
            _responsive: { md: 6 },
          },
          {
            name: { options: { label: "Name", default: "Support", prependIcon: "mdi-account" } },
            phone: { options: { label: "Phone", prependIcon: "mdi-phone" } },
            _responsive: { md: 6 },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Save", color: "primary" },
      click: (formData) => {
        submitted.value = { ...formData };
      },
    },
  };
</script>

<template>
  <v-switch v-model="submitReadonlyFields" label="options.submitReadonlyFields" color="primary" inset hide-details />

  <!-- the key remounts the form when the option changes -->
  <DataForm id="readonly-example" :key="String(submitReadonlyFields)" :api="api" :options="{ submitReadonlyFields }" />

  <v-alert v-if="submitted" class="mt-4" variant="tonal" type="info" title="Submitted data">
    <pre class="text-body-small">{{ submitted }}</pre>
  </v-alert>
</template>
