<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface OrderDto {
    quantity: number;
    discount: number;
  }

  const api: FormApi<OrderDto> = {
    rows: [
      {
        input: [
          {
            quantity: {
              type: "numberInput",
              options: { label: "Quantity", default: 1, min: 1, max: 99 },
              validation: "required|min_value:1",
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            discount: {
              type: "numberInput",
              options: {
                label: "Discount (%)",
                default: 0,
                min: 0,
                max: 100,
                step: 5,
                controlVariant: "split",
              },
            },
            _responsive: { sm: 12, md: 6 },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Order", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="number-input-example" :api="api" />
</template>
