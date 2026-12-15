<script setup lang="ts">
  const install = `app.use(DataForms, {
  icons: {
    alert: "mdi-alert-circle",
    close: "mdi-close",
    eye: "mdi-eye",
    eyeOff: "mdi-eye-off",
    information: "mdi-information",
    fileUpload: {
      file: "mdi-file",
      upload: "mdi-upload-circle",
      documentRemove: "mdi-file-document-remove",
      delete: "mdi-delete",
      cloudUpload: "mdi-cloud-upload",
      gallery: {
        plus: "mdi-plus",
        minus: "mdi-minus",
        rotateCCW: "mdi-rotate-left",
        rotateCW: "mdi-rotate-right",
      },
    },
    alias: { translate: "mdi-translate-variant" },
  },
});`;

  const inject = `const options = inject<DataformsPluginOptions>("dataformsPluginOptions");`;
</script>

<template>
  <DocsPage
    title="Plugin options"
    description="Options of `app.use(DataForms, options)`. All are optional and deep-merged with the defaults below."
  >
    <DocsHeading>Icons</DocsHeading>
    <p>Replace the default MDI icons, e.g. when your app uses another icon set:</p>
    <DocsCode :code="install" lang="ts" title="main.ts (defaults)" />

    <DocsHeading>In your components</DocsHeading>
    <p>The merged options are provided to your own components, e.g. inside a custom field:</p>
    <DocsCode :code="inject" lang="ts" />
  </DocsPage>
</template>
