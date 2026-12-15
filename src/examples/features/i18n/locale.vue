<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface ContactDto {
    name: string;
    email: string;
    topics: string[];
  }

  const locale = ref("el");

  const api: FormApi<ContactDto> = {
    rows: [
      {
        input: [
          {
            name: { options: { label: "Name" }, validation: "required|min:3" },
            email: { options: { label: "Email" }, validation: "required|email" },
            topics: {
              type: "selects",
              options: { label: "Topics", multiple: true, items: ["Sales", "Support", "Jobs"] },
              validation: "required",
            },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Send", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <v-btn-toggle v-model="locale" mandatory density="compact" variant="outlined" color="primary" class="mb-4">
    <v-btn v-for="code in ['en', 'el', 'de', 'pt']" :key="code" :value="code">{{ code }}</v-btn>
  </v-btn-toggle>

  <!-- validation messages follow the `locale` prop; the key remounts the form when it changes -->
  <DataForm id="locale-example" :key="locale" :api="api" :locale="locale" />
</template>
