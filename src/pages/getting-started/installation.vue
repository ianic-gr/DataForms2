<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const requirements: DocsApiRow[] = [
    { name: "vue", type: "^3.5", description: "Framework." },
    { name: "vuetify", type: "^4", description: "All rendered components (`VTextField`, `VDateInput`, …)." },
    { name: "pinia", type: "^4", description: "Form state lives in a Pinia store (`useDataformsStore`)." },
    { name: "vue-i18n", type: "^11", description: "UI strings (`$dataforms.*`) and validation messages." },
    { name: "moment", type: "^2.30", description: "Date parsing and formatting in the date pickers." },
    { name: "@mdi/font", type: "^7", description: "Default icons (`mdi-*`). Optional if you override every icon." },
  ];

  const components: DocsApiRow[] = [
    { name: "<DataForm>", description: "The form renderer. This is what you use 99% of the time." },
    { name: "<DataFormInput>", description: "Renders a list of field definitions. Useful inside dynamic components." },
    { name: "<DataFormInputErrors>", description: "Renders the validation errors of a list of field definitions as `v-alert`s." },
  ];

  const mainTs = `import { createApp } from "vue";
import { createPinia } from "pinia";
import { createI18n } from "vue-i18n";
import { createVuetify } from "vuetify";
import "vuetify/styles";
import "@mdi/font/css/materialdesignicons.css";

import DataForms from "@ianicdev/dataforms2";
import "@ianicdev/dataforms2/styles.css";
import { en, el } from "@ianicdev/dataforms2/locale";

import App from "./App.vue";

const i18n = createI18n({
  legacy: false, // required: DataForms2 uses the Composition API (useI18n)
  locale: "en",
  fallbackLocale: "en",
  messages: {
    // DataForms2 strings MUST live under the \`$dataforms\` key
    en: { $dataforms: en },
    el: { $dataforms: el },
  },
});

createApp(App)
  .use(createVuetify())
  .use(createPinia())
  .use(i18n)
  .use(DataForms)
  .mount("#app");`;

  const nuxtPlugin = `import DataForms from "@ianicdev/dataforms2";
import "@ianicdev/dataforms2/styles.css";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(DataForms);
});`;

  const nuxtI18n = `import { en, el } from "@ianicdev/dataforms2/locale";

export default defineI18nConfig(() => ({
  legacy: false,
  messages: {
    en: { $dataforms: en },
    el: { $dataforms: el },
  },
}));`;
</script>

<template>
  <DocsPage
    title="Installation"
    description="Install the package, then register Vuetify, Pinia, vue-i18n and the DataForms plugin on your app."
  >
    <DocsHeading>Requirements</DocsHeading>
    <p>DataForms2 does not bundle these libraries. Your app must provide and install them:</p>
    <DocsApiTable :rows="requirements" name-header="Package" type-header="Version" no-default />

    <DocsAlert type="warning" title="One copy of each">
      <code>vue</code>, <code>vuetify</code>, <code>pinia</code>, <code>vue-i18n</code> and <code>moment</code> are
      <strong>peer dependencies</strong>: install them in your app and register Vuetify, Pinia and vue-i18n on it.
      DataForms2 then uses your app's copy, so your Vuetify defaults, theme and icons reach the forms, and the date
      pickers follow your <code>moment.locale()</code>. Your app must resolve a single copy of each.
    </DocsAlert>

    <DocsHeading>Install</DocsHeading>
    <DocsCode code="npm install @ianicdev/dataforms2" lang="bash" />

    <DocsHeading>Vue 3 + Vite</DocsHeading>
    <DocsCode :code="mainTs" lang="ts" title="src/main.ts" />

    <p>The plugin registers three global components:</p>
    <DocsApiTable :rows="components" name-header="Component" no-type no-default />

    <DocsHeading>Nuxt 3 / 4</DocsHeading>
    <p>
      With Vuetify, Pinia (<code>@pinia/nuxt</code>) and vue-i18n (<code>@nuxtjs/i18n</code>) already set up, add a
      client plugin. The <code>.client</code> suffix is recommended because the form uses <code>window</code> and
      <code>document</code>.
    </p>
    <DocsCode :code="nuxtPlugin" lang="ts" title="plugins/dataforms.client.ts" />
    <p>Then add the DataForms2 translations under <code>$dataforms</code>:</p>
    <DocsCode :code="nuxtI18n" lang="ts" title="i18n.config.ts" />

    <DocsAlert type="tip">
      If Vite complains about duplicated Vue / Vuetify instances, add
      <code>build: { transpile: ["vuetify", "@ianicdev/dataforms2"] }</code> to <code>nuxt.config.ts</code>.
    </DocsAlert>

    <DocsHeading>Next steps</DocsHeading>
    <p>Build your first form in the <router-link to="/getting-started/quick-start">Quick start</router-link>.</p>
  </DocsPage>
</template>
