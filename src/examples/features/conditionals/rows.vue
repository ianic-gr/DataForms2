<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface ShippingDto {
    delivery: "pickup" | "courier";
    store: string;
    address: string;
    floor: string;
  }

  const api: FormApi<ShippingDto> = {
    rows: [
      {
        input: [
          {
            delivery: {
              type: "radioButtons",
              options: {
                label: "Delivery",
                inline: true,
                default: "pickup",
                list: [
                  { label: "Store pickup", value: "pickup" },
                  { label: "Courier", value: "courier" },
                ],
              },
            },
          },
        ],
      },
      {
        title: "Pickup",
        conditionals: [{ delivery: "pickup" }],
        input: [
          {
            store: {
              type: "selects",
              options: { label: "Store", items: ["Thessaloniki", "Athens"] },
              validation: "required",
            },
          },
        ],
      },
      {
        title: "Courier",
        conditionals: [{ delivery: "courier" }],
        input: [
          { address: { options: { label: "Address" }, validation: "required" }, _responsive: { md: 8 } },
          { floor: { options: { label: "Floor" } }, _responsive: { md: 4 } },
        ],
      },
    ],
    submit: {
      options: { text: "Continue", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="conditional-rows-example" :api="api" />
</template>
