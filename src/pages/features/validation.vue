<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const custom: DocsApiRow[] = [
    { name: "uuid", description: "The value is empty or a valid UUID (v1–v5)." },
    { name: "array", description: "The value is an array." },
    { name: "requiredAlias", description: "Every nested translation is filled in, e.g. `{ title: { en: \"Hi\", el: \"Γεια\" } }`." },
  ];

  const syntax = `validation: "required|min:4|max:24|email"          // string
validation: { required: true, regex: /^\\d{5}$/ }    // object
validation: "required|confirmed:@password"         // compare with another field`;
</script>

<template>
  <DocsPage
    title="Validation"
    description="DataForms registers every rule of [@vee-validate/rules](https://vee-validate.logaretm.com/v4/guide/global-validators#available-rules) plus three of its own. Messages use the field's label and the form's `locale`."
  >
    <DocsHeading>Rules</DocsHeading>
    <DocsCode :code="syntax" lang="ts" />

    <DocsExample file="features/validation/rules" title="Common rules">
      <p>Submit it empty, then open the debug panel's <strong>Errors</strong> tab.</p>
    </DocsExample>

    <DocsHeading :level="3">Custom rules</DocsHeading>
    <DocsApiTable :rows="custom" name-header="Rule" no-type no-default />

    <DocsHeading>Configuring vee-validate</DocsHeading>
    <p>
      The <code>veeValidateConfig</code> prop is merged into vee-validate's <code>configure()</code>, e.g. to validate
      while the user types:
    </p>

    <DocsExample file="features/validation/validate-on-input" title="Validate on input" />

    <DocsAlert type="info" title="Hidden and read-only fields">
      Fields hidden by <router-link to="/features/conditionals">conditionals</router-link> are unmounted, so their rules
      don't block the submit. <router-link to="/features/readonly">Read-only</router-link> fields skip validation.
    </DocsAlert>

    <DocsAlert type="tip">
      For server-side or cross-field errors use <code>v-model:validation</code>: see
      <router-link to="/features/binding#server-side-errors">Server-side errors</router-link>.
    </DocsAlert>
  </DocsPage>
</template>
