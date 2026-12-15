<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface FeedbackDto {
    rating: string;
    comment: string;
  }

  const form = ref();

  const api: FormApi<FeedbackDto> = {
    rows: [
      // render the `intro` slot of <DataForm> in this row
      { slots: ["intro"] },
      {
        input: [
          {
            rating: {
              type: "selects",
              options: {
                label: "Rating",
                items: [
                  { title: "Great", value: "5" },
                  { title: "Okay", value: "3" },
                  { title: "Bad", value: "1" },
                ],
              },
              // Vuetify's `selection` slot → the `ratingSelection` slot of <DataForm>
              itemSlots: [{ slot: "selection", template: "ratingSelection" }],
              validation: "required",
            },
            comment: { type: "textArea", options: { label: "Comment", rows: 2 } },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Send", color: "primary", prependIcon: "mdi-send" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="slots-example" ref="form" :api="api">
    <template #intro>
      <v-alert type="info" variant="tonal" density="compact" text="This alert is the “intro” row slot." />
    </template>

    <template #ratingSelection="{ item }">
      <v-icon v-for="n in Number(item.value)" :key="n" icon="mdi-star" color="amber" size="18" />
      <span class="ms-2">{{ item.title }}</span>
    </template>

    <!-- replaces the submit button; bind submitProps to keep type="submit" and submit.options -->
    <template #buttons="{ submitProps }">
      <v-btn variant="text" color="error">Cancel</v-btn>
      <v-btn variant="tonal" @click="form.validateOnly()">Validate only</v-btn>
      <v-btn v-bind="submitProps" />
    </template>
  </DataForm>
</template>
