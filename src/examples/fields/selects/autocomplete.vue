<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface CountryDto {
    country: string;
  }

  const api: FormApi<CountryDto> = {
    rows: [
      {
        input: [
          {
            country: {
              type: "autocomplete",
              options: {
                label: "Country",
                prependIcon: "mdi-earth",
                clearable: true,
                items: [
                  { title: "Greece", value: "GR" },
                  { title: "Germany", value: "DE" },
                  { title: "Portugal", value: "PT" },
                  { title: "United Kingdom", value: "GB" },
                ],
              },
              // render the Vuetify `item` slot with the `countryItem` slot of <DataForm>
              itemSlots: [{ slot: "item", template: "countryItem" }],
              validation: "required",
            },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Submit", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="autocomplete-example" :api="api">
    <template #countryItem="{ props, item }">
      <v-list-item v-bind="props" :title="item.title" :subtitle="item.value" prepend-icon="mdi-flag-outline" />
    </template>
  </DataForm>
</template>
