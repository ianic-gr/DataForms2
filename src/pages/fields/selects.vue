<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const types: DocsApiRow[] = [
    { name: "selects", type: "v-select", description: "`items: [{ title, value }]`. Stores the `value` unless `returnObject: true`." },
    { name: "autocomplete", type: "v-autocomplete", description: "Same behaviour as `selects`, with filtering." },
    { name: "combobox", type: "v-combobox", description: "Free-text entries are shown as dark chips, known items as primary chips." },
  ];
</script>

<template>
  <DocsPage
    title="Selects"
    description="Pick one or many values from a list. With `multiple: true`, `selects` and `autocomplete` add a **Select All** item."
    :tags="['selects', 'autocomplete', 'combobox']"
  >
    <DocsApiTable :rows="types" name-header="type" type-header="Renders" no-default />

    <DocsHeading>Usage</DocsHeading>

    <DocsExample file="fields/selects/select" title="Select" />

    <DocsExample file="fields/selects/multiple" title="Multiple">
      <p>The <strong>Select All</strong> item is translated with the app's vue-i18n locale (see the settings drawer).</p>
    </DocsExample>

    <DocsExample file="fields/selects/autocomplete" title="Autocomplete with a custom item slot">
      <p>
        <code>itemSlots</code> forwards a Vuetify slot of the input (<code>slot</code>) to a named slot of
        <code>&lt;DataForm&gt;</code> (<code>template</code>). See <router-link to="/features/slots">Slots</router-link>.
      </p>
    </DocsExample>

    <DocsExample file="fields/selects/combobox" title="Combobox" />
  </DocsPage>
</template>
