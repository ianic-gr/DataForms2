<template>
  <DocsPage
    title="File input"
    description="`fileInput` renders a `v-file-input`. The value is a `File`, or `File[]` with `multiple: true`."
    :tags="['fileInput']"
  >
    <DocsHeading>Usage</DocsHeading>

    <DocsExample file="fields/files/file-input">
      <p>Validate the type and size with the <code>mimes</code>, <code>ext</code> and <code>size</code> rules.</p>
    </DocsExample>

    <DocsAlert type="tip">
      Need drag &amp; drop, previews or already uploaded files? Use <router-link to="/fields/file-upload">File upload</router-link>.
    </DocsAlert>
  </DocsPage>
</template>
