<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const options: DocsApiRow[] = [
    { name: "format", type: "string", default: "MM-DD-YYYY", description: "How the date is displayed, in [moment](https://momentjs.com/docs/#/displaying/format/) tokens." },
    { name: "returnFormat", type: "string", default: "MM-DD-YYYY", description: "How the value is stored and submitted. `dateTimePicker` defaults to `MM-DD-YYYY HH:mm`." },
    { name: "default", type: "string | string[]", description: "Initial value, in `returnFormat`." },
    { name: "datepicker", type: "object", description: "Props of the Vuetify date picker: `multiple: true | \"range\"`, `allowedDates`, `min`, `max`…" },
    { name: "timepicker", type: "object", description: "`dateTimePicker` only: props of the Vuetify time picker (`format`, `allowedHours`, `allowedMinutes`…)." },
  ];
</script>

<template>
  <DocsPage
    title="Date pickers"
    description="`datepicker` renders a `v-date-input`; `dateTimePicker` a text field with a date and a time tab in a dialog."
    :tags="['datepicker', 'dateTimePicker']"
  >
    <DocsHeading>Options</DocsHeading>
    <DocsApiTable :rows="options" name-header="options." />

    <DocsHeading>Usage</DocsHeading>

    <DocsExample file="fields/date-pickers/date" title="Date">
      <p>The user sees <code>DD/MM/YYYY</code>; the form stores <code>MM-DD-YYYY</code>. Open the debug panel to compare.</p>
    </DocsExample>

    <DocsExample file="fields/date-pickers/date-time" title="Date and time" />

    <DocsExample file="fields/date-pickers/multiple-range" title="Multiple dates and ranges">
      <p>A range is stored as every date between the first and the last one.</p>
    </DocsExample>
  </DocsPage>
</template>
