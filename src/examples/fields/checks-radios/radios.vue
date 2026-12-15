<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface PaymentDto {
    payment: "visa" | "paypal" | "stripe";
  }

  const api: FormApi<PaymentDto> = {
    rows: [
      {
        input: [
          {
            payment: {
              type: "radioButtons",
              options: {
                label: "Pay with",
                inline: true,
                list: [
                  { label: "Visa", value: "visa" },
                  { label: "PayPal", value: "paypal" },
                  { label: "Stripe", value: "stripe" },
                ],
              },
              validation: "required",
            },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Pay", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="radios-example" :api="api" />
</template>
