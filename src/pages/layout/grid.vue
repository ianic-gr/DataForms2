<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const rowKeys: DocsApiRow[] = [
    { name: "input", type: "Column[]", description: "The columns of the row. Each column is an object of `fieldName: FieldDefinition`." },
    { name: "title", type: "string | { component, bind? }", description: "Heading above the row, or your own component rendered with `bind` as props." },
    { name: "theme", type: "\"Plain\" | \"Card\" | \"Breeze\" | \"Fluid\"", default: "\"Plain\"", description: "Visual theme of the row. See [Themes](/layout/themes)." },
    { name: "options", type: "object", description: "Props of the theme wrapper, e.g. the `v-card` props with `theme: \"Card\"`." },
    { name: "conditionals", type: "Conditional[]", description: "Show the row only when the conditions match. See [Conditionals](/features/conditionals)." },
    { name: "slots", type: "string[]", description: "Slots of `<DataForm>` to render in this row. See [Slots](/features/slots)." },
    { name: "tabs", type: "{ options?, items }", description: "Render tabs. See [Tabs](/layout/tabs)." },
    { name: "accordion", type: "{ options?, items }", description: "Render expansion panels. See [Accordion](/layout/accordion)." },
    { name: "dynamic", type: "{ component, fields?, … }", description: "Render your own component. See [Custom components](/fields/dynamic)." },
  ];

  const column = `input: [
  { first: {...}, _responsive: { sm: 12, md: 6 } }, // <v-col cols="12" sm="12" md="6">
  { last:  {...}, _responsive: { sm: 12, md: 6 } },
]`;
</script>

<template>
  <DocsPage
    title="Rows & columns"
    description="A form is a list of rows. Every row is a `<v-row>`, every column of its `input` a `<v-col>`, and every key of a column a field."
  >
    <DocsHeading>Responsive columns</DocsHeading>
    <p>
      Columns are <code>&lt;v-col cols="12"&gt;</code> by default. Put any <code>v-col</code> breakpoint prop in
      <code>_responsive</code>. Several fields in the same column are stacked vertically.
    </p>
    <DocsCode :code="column" lang="ts" />

    <DocsExample file="layout/grid/responsive" title="Address form">
      <p>Resize the window to see the columns wrap.</p>
    </DocsExample>

    <DocsHeading>Rows</DocsHeading>
    <p>Each row can have a title, its own theme and its own options.</p>

    <DocsExample file="layout/grid/rows" title="Titled rows" />

    <DocsHeading>Row API</DocsHeading>
    <DocsApiTable :rows="rowKeys" name-header="Key" />
  </DocsPage>
</template>
