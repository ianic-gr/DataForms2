<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface UserDto {
    name: string;
    email: string;
    newsletter: boolean;
  }

  // Values present at mount win over `options.default`.
  // After mount `binder` IS the form's values object: mutate it, don't replace it.
  const binder = ref<Partial<UserDto>>({ name: "Ada Lovelace" });

  const api: FormApi<UserDto> = {
    rows: [
      {
        input: [
          {
            name: { options: { label: "Name" }, validation: "required" },
            email: { options: { label: "Email", default: "ada@example.com" }, validation: "required|email" },
            newsletter: { type: "switchButton", options: { label: "Newsletter", color: "primary" } },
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
  <v-row>
    <v-col cols="12" md="7">
      <DataForm id="binder-example" v-model:binder="binder" :api="api" />
    </v-col>

    <v-col cols="12" md="5">
      <v-card variant="tonal" rounded="lg">
        <v-card-title class="text-title-medium">Outside the form</v-card-title>
        <v-card-text>
          <pre class="text-body-small mb-4">{{ binder }}</pre>
          <div class="d-flex flex-wrap ga-2">
            <v-btn size="small" @click="binder.name = 'Grace Hopper'">name = "Grace Hopper"</v-btn>
            <v-btn size="small" @click="binder.email = 'not-an-email'">email = "not-an-email"</v-btn>
            <v-btn size="small" @click="binder.newsletter = !binder.newsletter">toggle newsletter</v-btn>
          </div>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>
