<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const types: DocsApiRow[] = [
    { name: "textField", type: "v-text-field", description: "The default type: `type` may be omitted." },
    { name: "textArea", type: "v-textarea", description: "Multi-line text." },
    { name: "password", type: "v-text-field", description: "With a show / hide toggle." },
    { name: "numberInput", type: "v-number-input", description: "Value is a number." },
  ];
</script>

<template>
  <DocsPage
    title="Text inputs"
    description="Single and multi-line text, passwords and numbers. Everything in `options` is passed to the Vuetify component as props."
    :tags="['textField', 'textArea', 'password', 'numberInput']"
  >
    <DocsApiTable :rows="types" name-header="type" type-header="Renders" no-default />

    <DocsHeading>Usage</DocsHeading>

    <DocsExample file="fields/text-inputs/text-field" title="Text field">
      <p>
        Labels, icons, hints, prefixes and counters are plain <code>v-text-field</code> props. A
        <code>tooltip</code> adds an info icon after the input. Required fields get a <code>*</code> after their label.
      </p>
    </DocsExample>

    <DocsExample file="fields/text-inputs/text-area" title="Text area" />

    <DocsExample file="fields/text-inputs/password" title="Password">
      <p>
        The <code>confirmed:@password</code> rule compares a field with another field of the same form.
      </p>
    </DocsExample>

    <DocsExample file="fields/text-inputs/number-input" title="Number input" />
  </DocsPage>
</template>
