<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface CheckoutDto {
    name: string;
    surname: string;
    company: string;
    vat: string;
    address: string;
    phone: string;
    payment: "visa" | "paypal" | "";
  }

  const form = ref();

  const api: FormApi<CheckoutDto> = {
    rows: [
      {
        tabs: {
          options: { header: "Checkout", color: "primary" },
          items: [
            {
              title: "Personal",
              input: [
                { name: { options: { label: "First name" }, validation: "required" }, _responsive: { md: 6 } },
                { surname: { options: { label: "Last name" }, validation: "required" }, _responsive: { md: 6 } },
              ],
              // a titled v-card with its own fields inside the tab
              inputGroups: [
                {
                  title: "Company (optional)",
                  options: { variant: "tonal" },
                  input: [
                    { company: { options: { label: "Company" } }, _responsive: { md: 6 } },
                    { vat: { options: { label: "VAT number" } }, _responsive: { md: 6 } },
                  ],
                },
              ],
            },
            {
              title: "Billing",
              input: [
                {
                  address: { options: { label: "Address" }, validation: "required" },
                  phone: { options: { label: "Phone" }, validation: "required", tooltip: { text: "For the courier" } },
                },
              ],
            },
            {
              title: "Payment",
              input: [
                {
                  payment: {
                    type: "radioButtons",
                    options: {
                      label: "Pay with",
                      default: "",
                      list: [
                        { label: "Visa", value: "visa" },
                        { label: "PayPal", value: "paypal" },
                      ],
                    },
                    validation: "required",
                  },
                },
              ],
            },
          ],
        },
      },
    ],
    submit: {
      options: { text: "Place order", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <div class="d-flex ga-2 mb-4">
    <v-btn v-for="(tab, i) in ['Personal', 'Billing', 'Payment']" :key="tab" size="small" variant="tonal" @click="form.changeLeaf(i)">
      changeLeaf({{ i }})
    </v-btn>
  </div>

  <DataForm id="tabs-example" ref="form" :api="api" />
</template>
