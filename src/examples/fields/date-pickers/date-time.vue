<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface CallbackDto {
    reminder: string;
  }

  const api: FormApi<CallbackDto> = {
    rows: [
      {
        input: [
          {
            reminder: {
              type: "dateTimePicker",
              options: {
                label: "When should we call you?",
                prependIcon: "mdi-calendar-clock",
                default: "07/02/1993 09:30:00",
                format: "DD/MM/YYYY H:mm",
                returnFormat: "MM-DD-YYYY HH:mm",
                timepicker: {
                  format: "24hr",
                  // office hours, every 10 minutes
                  allowedHours: (hour: number) => hour >= 9 && hour <= 17,
                  allowedMinutes: (minute: number) => minute % 10 === 0,
                },
              },
              validation: "required",
            },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Book a call", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="datetime-example" :api="api" />
</template>
