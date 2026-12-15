<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface CouponDto {
    coupon: string;
  }

  const api: FormApi<CouponDto> = {
    rows: [
      {
        input: [
          {
            coupon: {
              options: { label: "Coupon code", hint: "8 upper-case letters or digits", "persistent-hint": true },
              validation: { required: true, regex: /^[A-Z0-9]{8}$/ },
            },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Apply", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <!-- merged into vee-validate's configure() -->
  <DataForm id="validate-on-input-example" :api="api" :vee-validate-config="{ validateOnInput: true }" />
</template>
