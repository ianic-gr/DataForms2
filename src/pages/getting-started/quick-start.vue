<script setup lang="ts">
  const shape = `interface FormApi<T> {
  rows: Row<T>[];      // each row is a <v-row>
  submit?: Submit<T>;  // omit to render no submit button
}`;
</script>

<template>
  <DocsPage
    title="Quick start"
    description="A complete contact form: two responsive columns, a select, a text area, validation and a submit handler."
  >
    <DocsHeading>Your first form</DocsHeading>
    <p>
      Describe the form in an <code>api</code> object and pass it to <code>&lt;DataForm&gt;</code> with a unique
      <code>id</code>. Submit it empty to see the validation, then fill it in.
    </p>

    <DocsExample file="getting-started/contact-form" />

    <DocsAlert type="warning" title="The id must be unique">
      The <code>id</code> is the key of the form in the store. Two forms mounted at the same time with the same id share
      their values.
    </DocsAlert>

    <DocsHeading>The api object</DocsHeading>
    <DocsCode :code="shape" lang="ts" />
    <ul>
      <li><strong>rows</strong>: each row holds <code>input</code> columns, or <code>tabs</code>, an <code>accordion</code>, slots or a dynamic component. See <router-link to="/layout/grid">Rows &amp; columns</router-link>.</li>
      <li><strong>input</strong>: an array of columns; every key of a column is a field name and becomes a key of the submitted data.</li>
      <li><strong>options</strong>: passed straight to the Vuetify component as props.</li>
      <li><strong>submit</strong>: the props of the submit button and the <code>click</code> handler. See <router-link to="/features/submit">Submit &amp; events</router-link>.</li>
    </ul>

    <DocsHeading>TypeScript</DocsHeading>
    <p>
      Pass your form's DTO to <code>FormApi</code> (e.g. <code>FormApi&lt;ContactDto&gt;</code>): field names, default
      values, conditionals and the submitted data are type-checked, and each field's <code>options</code> accept the
      props of the Vuetify component its <code>type</code> renders.
    </p>
  </DocsPage>
</template>
