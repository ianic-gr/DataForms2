<script setup lang="ts">
  import { repoUrl } from "@/docs/nav";
  import pkg from "../../package.json";

  const features = [
    { icon: "mdi-code-json", title: "Schema-driven", text: "One object describes rows, fields, validation and the submit action." },
    { icon: "mdi-form-textbox", title: "16 field types", text: "Text, selects, checks, dates, files, drag & drop uploads, static HTML and your own components." },
    { icon: "mdi-check-decagram-outline", title: "Validation built in", text: "Every vee-validate rule plus uuid, array and requiredAlias, with localised messages." },
    { icon: "mdi-view-dashboard-outline", title: "Layout", text: "Responsive grid columns, tabs, accordions, input groups and four themes." },
    { icon: "mdi-eye-off-outline", title: "Conditional fields", text: "Show and hide fields or whole rows from other values, with AND / OR logic." },
    { icon: "mdi-swap-horizontal", title: "Two-way binding", text: "Read and write the values from outside with v-model:binder, inject server errors with v-model:validation." },
  ];

  const install = "npm install @ianicdev/dataforms2";
</script>

<template>
  <DocsPage
    title="DataForms 2"
    description="A Vue 3 plugin that renders complete [Vuetify](https://vuetifyjs.com) forms from a plain object. Describe rows, fields, validation and the submit action in one `api` object; `<DataForm>` builds the layout, wires up vee-validate, keeps the values in a Pinia store and hands you clean data on submit."
    :tags="[`v${pkg.version}`, 'Vue 3', 'Vuetify 4', 'TypeScript']"
  >
    <div class="d-flex flex-wrap ga-3 mb-8">
      <v-btn color="primary" size="large" rounded="lg" to="/getting-started/installation" append-icon="mdi-arrow-right">
        Get started
      </v-btn>
      <v-btn variant="tonal" size="large" rounded="lg" to="/debug/playground" prepend-icon="mdi-play-circle-outline">
        Open the playground
      </v-btn>
      <v-btn variant="text" size="large" rounded="lg" :href="repoUrl" target="_blank" prepend-icon="mdi-github">
        GitHub
      </v-btn>
    </div>

    <DocsCode :code="install" lang="bash" />

    <DocsHeading>Features</DocsHeading>

    <v-row>
      <v-col v-for="feature in features" :key="feature.title" cols="12" sm="6" md="4">
        <v-card variant="outlined" rounded="lg" class="pa-4 h-100 docs-pager">
          <v-avatar color="primary" variant="tonal" rounded="lg" class="mb-3">
            <v-icon :icon="feature.icon" />
          </v-avatar>
          <div class="text-title-medium font-weight-bold mb-1">{{ feature.title }}</div>
          <div class="text-body-medium text-medium-emphasis">{{ feature.text }}</div>
        </v-card>
      </v-col>
    </v-row>

    <DocsHeading>See it in action</DocsHeading>

    <p>
      Every example in these docs is live. Use the toolbar of an example to view its <strong>source</strong>
      (<v-icon icon="mdi-code-tags" size="small" />), open the <strong>debug panel</strong>
      (<v-icon icon="mdi-bug-outline" size="small" />) with the form's live values, errors, registered inputs and
      events, invert its theme or remount it.
    </p>

    <DocsExample file="getting-started/contact-form" />

    <DocsHeading>Where to next?</DocsHeading>

    <ul>
      <li><router-link to="/getting-started/installation">Installation</router-link>: set up Vuetify, Pinia, vue-i18n and the plugin.</li>
      <li><router-link to="/fields/text-inputs">Fields</router-link>: every field type with examples.</li>
      <li><router-link to="/api/form-definition">Form definition</router-link>: the complete <code>api</code> reference.</li>
      <li><router-link to="/debug/playground">Playground</router-link>: edit a form definition and watch it render live.</li>
    </ul>
  </DocsPage>
</template>
