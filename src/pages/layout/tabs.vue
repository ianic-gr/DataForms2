<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const options: DocsApiRow[] = [
    { name: "header", type: "string", description: "Title of a toolbar above the tabs. No toolbar when empty." },
    { name: "color", type: "string", default: "\"primary\"", description: "Color of the toolbar and the tab slider." },
    { name: "toolbar", type: "object", description: "Props of the `v-toolbar`." },
  ];

  const items: DocsApiRow[] = [
    { name: "title", type: "string", description: "Tab label." },
    { name: "input", type: "Column[]", description: "The fields of the tab, as in a row." },
    { name: "inputGroups", type: "{ title, options?, input }[]", description: "Titled `v-card`s with their own fields. `options` are the card props." },
    { name: "dynamic", type: "{ component, fields? }", description: "Your own component in the tab; it also receives `active`." },
  ];
</script>

<template>
  <DocsPage
    title="Tabs"
    description="Split a long form into tabs. On a failed submit the form switches to the first tab with an error."
    :tags="['row.tabs', 'inputGroups']"
  >
    <DocsHeading>Usage</DocsHeading>

    <DocsExample file="layout/tabs/checkout" title="Checkout">
      <p>
        Click <strong>Place order</strong> on the last tab: the form jumps back to the first tab with an error. The
        buttons above call the exposed <code>changeLeaf(index)</code> method.
      </p>
    </DocsExample>

    <DocsAlert type="info">
      Fields rendered by a <code>dynamic</code> component must be listed in <code>dynamic.fields</code> for the form to
      find their tab on errors.
    </DocsAlert>

    <DocsHeading>API</DocsHeading>
    <DocsHeading :level="3">tabs.options</DocsHeading>
    <DocsApiTable :rows="options" name-header="Key" />
    <DocsHeading :level="3">tabs.items</DocsHeading>
    <DocsApiTable :rows="items" name-header="Key" no-default />
  </DocsPage>
</template>
