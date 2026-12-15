<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const slots: DocsApiRow[] = [
    { name: "buttons", type: "{ submitProps }", description: "Replaces the submit button. Bind `submitProps` to your own `v-btn` to keep `type=\"submit\"` and `submit.options`." },
    { name: "any name in row.slots", type: "–", description: "Your content, rendered inside that row." },
    { name: "any itemSlots[].template", type: "Vuetify slot props", description: "Custom rendering of a Vuetify slot of a field (+ `active` inside tabs)." },
  ];
</script>

<template>
  <DocsPage
    title="Slots"
    description="Put your own content in a row, customise how a field renders its items, or replace the submit button."
    :tags="['row.slots', 'itemSlots', '#buttons']"
  >
    <DocsApiTable :rows="slots" name-header="Slot" type-header="Props" no-default />

    <DocsHeading>Usage</DocsHeading>
    <DocsExample file="features/slots/slots" title="Row slot, item slot and buttons" />

    <DocsHeading>Custom inputs in a slot</DocsHeading>
    <p>
      Bind your own inputs to <code>v-model:binder</code> and they become part of the submitted data. Validate them in
      <code>beforeSubmit</code> through <code>v-model:validation</code>.
    </p>
    <DocsExample file="features/slots/binder-slot" />
  </DocsPage>
</template>
