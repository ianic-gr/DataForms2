<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const types: DocsApiRow[] = [
    { name: "checkBoxes", type: "v-checkbox × n", description: "`items: [\"a\", \"b\"]` or `[{ label | text, value }]`. Value is an array." },
    { name: "radioButtons", type: "v-radio-group", description: "`list` (or `items`): `[{ label, value }]`." },
    { name: "switchButton", type: "v-switch", description: "Value is a boolean." },
  ];
</script>

<template>
  <DocsPage
    title="Checkboxes & radios"
    description="Selection controls: a group of checkboxes, a radio group and a switch."
    :tags="['checkBoxes', 'radioButtons', 'switchButton']"
  >
    <DocsApiTable :rows="types" name-header="type" type-header="Renders" no-default />

    <DocsHeading>Usage</DocsHeading>

    <DocsExample file="fields/checks-radios/checkboxes" title="Checkboxes">
      <p>The value is the array of the checked <code>value</code>s, so <code>required</code> needs at least one.</p>
    </DocsExample>

    <DocsExample file="fields/checks-radios/radios" title="Radio buttons" />

    <DocsExample file="fields/checks-radios/switch" title="Switch" />
  </DocsPage>
</template>
