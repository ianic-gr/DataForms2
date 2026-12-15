<script setup lang="ts">
  import type { FormApi } from "@/types";
  import { useDate } from "vuetify";

  interface DeadlineDto {
    /** Stored in `returnFormat`. */
    deadline: string;
  }

  const adapter = useDate();

  const api: FormApi<DeadlineDto> = {
    rows: [
      {
        input: [
          {
            deadline: {
              type: "datepicker",
              options: {
                label: "Deadline (even days only)",
                prependIcon: "mdi-calendar",
                default: "07-02-1993",
                format: "DD/MM/YYYY", // what the user sees
                returnFormat: "MM-DD-YYYY", // what is stored and submitted
                // props of the Vuetify date picker
                datepicker: {
                  allowedDates: (val: unknown) => parseInt(adapter.toISO(val).split("-")[2], 10) % 2 === 0,
                },
              },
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
  <DataForm id="datepicker-example" :api="api" />
</template>
