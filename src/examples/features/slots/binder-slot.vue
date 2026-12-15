<script setup lang="ts">
  import type { ExternalValidation, FormApi } from "@/types";

  /** `email` is a DataForms field; `name` and `surname` are your own inputs in a row slot. */
  interface PersonDto {
    name: string;
    surname: string;
    email: string;
  }

  const binder = ref<Partial<PersonDto>>({ name: "", surname: "" });
  const validation = ref<ExternalValidation<PersonDto>>({});

  const api: FormApi<PersonDto> = {
    rows: [
      { slots: ["custom"] },
      { input: [{ email: { options: { label: "Email" }, validation: "required|email" } }] },
    ],
    submit: {
      options: { text: "Submit", color: "primary" },
      beforeSubmit(fields) {
        // validate the custom inputs yourself
        validation.value.name = fields.name ? null : "Name is required";
      },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="binder-slot-example" v-model:binder="binder" v-model:validation="validation" :api="api">
    <template #custom>
      <v-row>
        <v-col cols="12" md="6">
          <v-text-field v-model="binder.name" label="Name (custom input)" :error-messages="validation.name ?? undefined" />
        </v-col>
        <v-col cols="12" md="6">
          <v-text-field v-model="binder.surname" label="Surname (custom input)" />
        </v-col>
      </v-row>
    </template>
  </DataForm>
</template>
