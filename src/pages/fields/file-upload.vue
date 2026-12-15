<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const options: DocsApiRow[] = [
    { name: "options.multiple", type: "boolean", default: "false", description: "Accept several files. The value is then `File[]`." },
    { name: "options.filterByType", type: "string", description: "Only accept matching files in the dialog, e.g. `\"image/*\"`." },
    { name: "options.maxFileSize", type: "number", description: "Maximum size in bytes." },
    { name: "preview", type: "{ id, file }[] | null", description: "Files already uploaded; `file` is their URL. Shown in the gallery." },
    { name: "onDelete", type: "(file) => unknown", description: "Called when the user removes a file of `preview`." },
  ];
</script>

<template>
  <DocsPage
    title="File upload"
    description="`fileUpload` is a drop zone with an upload dialog and an image gallery (zoom, rotate) for new and existing files."
    :tags="['fileUpload']"
  >
    <DocsHeading>Options</DocsHeading>
    <DocsApiTable :rows="options" name-header="Key" />

    <DocsHeading>Usage</DocsHeading>

    <DocsExample file="fields/files/file-upload-gallery" title="Gallery with existing files">
      <p>
        <code>preview</code> lists files that are already on your server. Make the <code>api</code> a
        <code>computed</code> so the gallery follows your list when <code>onDelete</code> removes one.
      </p>
    </DocsExample>

    <DocsExample file="fields/files/file-upload-single" title="Single file" />
  </DocsPage>
</template>
