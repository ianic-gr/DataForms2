<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface AddressDto {
    street: string;
    number: string;
    city: string;
    zip: string;
    country: string;
  }

  const api: FormApi<AddressDto> = {
    rows: [
      {
        title: "Address",
        input: [
          // every object in `input` is a <v-col>; `_responsive` holds its breakpoint props
          { street: { options: { label: "Street" } }, _responsive: { cols: 12, md: 9 } },
          { number: { options: { label: "No." } }, _responsive: { cols: 12, md: 3 } },
          {
            // several fields in one column are stacked
            city: { options: { label: "City" } },
            zip: { options: { label: "ZIP code" } },
            _responsive: { cols: 12, md: 6 },
          },
          { country: { options: { label: "Country" } }, _responsive: { cols: 12, md: 6 } },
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
  <DataForm id="responsive-example" :api="api" />
</template>
