<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const problems: DocsApiRow[] = [
    { name: "getActivePinia() was called but there was no active Pinia", description: "Install Pinia on the app **before** rendering a `<DataForm>`." },
    { name: "“Must be called at the top of a setup function” / useI18n errors", description: "Install vue-i18n with `legacy: false`." },
    { name: "Texts like $dataforms.select.selectAll show up literally", description: "Add the locale messages under the `$dataforms` key. See [Internationalisation](/features/i18n)." },
    { name: "Icons are empty squares", description: "Import `@mdi/font/css/materialdesignicons.css` or override the icons in the [plugin options](/api/plugin-options)." },
    { name: "Inputs render unstyled", description: "Import `vuetify/styles` and `@ianicdev/dataforms2/styles.css`." },
    { name: "No app theme, inject() warnings or “multiple Vue copies”", description: "The app loads two copies of `vue` / `vuetify` / `pinia` (common with `npm link`). Add `resolve: { dedupe: [\"vue\", \"vuetify\", \"pinia\", \"vue-i18n\"] }` to the app's Vite config." },
    { name: "Fields ignore the defaults of createVuetify()", description: "Update to 1.21.0 or later, and check that `npm ls vuetify` shows a single copy. In Breeze and Fluid rows, the theme's `variant` (and Fluid's `density` / `singleLine`) replace yours: set them in the field's `options`. See [Themes](/layout/themes)." },
    { name: "Two forms share values", description: "Give each `<DataForm>` a unique `id`." },
    { name: "Cannot find component type: X", description: "Check the spelling of `type`. See the [field types](/api/form-definition)." },
    { name: "Fields inside a tab don't open on error", description: "List the fields rendered by a `dynamic` component in `dynamic.fields`." },
    { name: "Changing binder after mount does nothing", description: "Mutate the binder (`binder.value.email = …`) instead of replacing it. See [Binding values](/features/binding)." },
  ];

  const storeAccess = `// \`dataformsStore\` is exposed on the <DataForm> template ref
const form = formRef.value.dataformsStore.getCurrentForm("contact");
console.log(form.fields, form.errors, form.inputs, form.valid, form.unsaved);`;

  const domListener = `document.addEventListener("dataFormSubmitFailed", (event) => {
  console.warn("Validation failed in", event.detail.formID);
});`;
</script>

<template>
  <DocsPage title="Troubleshooting" description="Common problems, their fixes, and how to look inside a form.">
    <DocsHeading>Common problems</DocsHeading>
    <DocsApiTable :rows="problems" name-header="Symptom" no-type no-default />

    <DocsHeading>Debugging a form</DocsHeading>

    <DocsHeading :level="3">The debug panel</DocsHeading>
    <p>
      Every example in these docs has a debug panel (<v-icon icon="mdi-bug-outline" size="small" />) with the form's
      live <strong>values</strong>, <strong>errors</strong>, registered <strong>inputs</strong> (type, validation, flags)
      and an <strong>event log</strong> of value changes and submits. Its buttons call the exposed methods:
      <code>validateOnly()</code>, <code>submit()</code>, <code>submit(false, true)</code> and
      <code>setLoading()</code>. Open all panels by default, or log events to the console, from the settings drawer.
    </p>

    <DocsHeading :level="3">Reading the store</DocsHeading>
    <p>The state of every mounted form lives in a Pinia store, also visible in the Vue devtools under <code>dataforms</code>:</p>
    <DocsCode :code="storeAccess" lang="ts" />

    <DocsHeading :level="3">Listening from anywhere</DocsHeading>
    <DocsCode :code="domListener" lang="ts" />

    <DocsAlert type="tip">
      Reproduce a problem in the <router-link to="/debug/playground">Playground</router-link> to rule out your own code.
    </DocsAlert>
  </DocsPage>
</template>
