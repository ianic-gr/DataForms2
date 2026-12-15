<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const themes: DocsApiRow[] = [
    { name: "Plain", description: "Default. Filled inputs, `*` after required labels, the row `title` as a heading." },
    { name: "Card", description: "Like Plain, wrapped in a `v-card`; `row.options` are the card props." },
    { name: "Breeze", description: "Outlined inputs with an upper-case label above each field." },
    { name: "Fluid", description: "Compact, outlined, single-line inputs with the label in a column on the left." },
  ];

  const classes: DocsApiRow[] = [
    { name: ".dataforms-field", description: "Every field." },
    { name: ".dataforms-<type>--<formId>_<field>", description: "One field of one form, e.g. `.dataforms-textField--contact_email`." },
    { name: ".dataforms-<type>--<formId>", description: "Every field of a type in one form." },
    { name: ".dataforms-<type>--<field>", description: "A field name in every form." },
    { name: ".dataforms-row / .dataforms-input", description: "Row and column wrappers." },
    { name: ".dataforms-actions-row", description: "The row of the submit button." },
    { name: ".sublayout-tabs / .dataforms-inputGroups", description: "Tabs and input groups." },
  ];
</script>

<template>
  <DocsPage
    title="Themes"
    description="Set `theme` per row. Rows of one form can use different themes."
    :tags="['Plain', 'Card', 'Breeze', 'Fluid']"
  >
    <DocsApiTable :rows="themes" name-header="theme" no-type no-default />

    <DocsHeading>Examples</DocsHeading>
    <DocsExample file="layout/themes/plain" title="Plain" />
    <DocsExample file="layout/themes/card" title="Card" />
    <DocsExample file="layout/themes/breeze" title="Breeze" />
    <DocsExample file="layout/themes/fluid" title="Fluid" />

    <DocsHeading>CSS classes</DocsHeading>
    <p>Every field and wrapper gets classes you can target in your own styles:</p>
    <DocsApiTable :rows="classes" name-header="Class" no-type no-default />
  </DocsPage>
</template>
