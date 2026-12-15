<template>
  <DocsPage
    title="Epic (static content)"
    description="`epic` is not an input: it renders text or HTML between the fields, such as instructions or a disclaimer. It is not submitted."
    :tags="['epic']"
  >
    <DocsHeading>Usage</DocsHeading>

    <DocsExample file="fields/epic/text-html" />

    <DocsAlert type="info">
      <code>options.text</code> is rendered as plain text. <code>options.html</code> is sanitised with DOMPurify before
      it is rendered, so scripts and event handlers are removed.
    </DocsAlert>
  </DocsPage>
</template>
