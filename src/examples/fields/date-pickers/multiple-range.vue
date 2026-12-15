<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface AvailabilityDto {
    days: string[];
    /** Every date of the range. */
    vacation: string[];
  }

  const api: FormApi<AvailabilityDto> = {
    rows: [
      {
        input: [
          {
            days: {
              type: "datepicker",
              options: {
                label: "Available days",
                prependIcon: "mdi-calendar-multiselect",
                default: ["07-02-1993", "07-05-1993"],
                format: "DD/MM/YYYY",
                returnFormat: "MM-DD-YYYY",
                datepicker: { multiple: true },
              },
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            vacation: {
              type: "datepicker",
              options: {
                label: "Vacation",
                prependIcon: "mdi-calendar-range",
                default: ["07-02-1993", "07-08-1993"],
                format: "DD/MM/YYYY",
                returnFormat: "MM-DD-YYYY",
                datepicker: { multiple: "range" },
              },
            },
            _responsive: { sm: 12, md: 6 },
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
  <DataForm id="datepicker-multiple-example" :api="api" />
</template>
