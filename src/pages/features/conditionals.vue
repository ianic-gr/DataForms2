<script setup lang="ts">
  const rule = `conditionals: [
  { name: "Bob", deadline: "now" }, // name === "Bob" AND deadline === "now"
  { name: "John" },                 // OR name === "John"
]`;
</script>

<template>
  <DocsPage
    title="Conditionals"
    description="Show fields or whole rows only when other fields have certain values."
    :tags="['conditionals']"
  >
    <DocsHeading>Syntax</DocsHeading>
    <p>
      <code>conditionals</code> is an array of objects: <strong>objects are OR-ed, keys inside an object are
      AND-ed</strong>. A value matches when it equals the field value or, for array fields (multi-selects,
      checkboxes), when the array includes it.
    </p>
    <DocsCode :code="rule" lang="ts" />

    <DocsHeading>Fields</DocsHeading>
    <DocsExample file="features/conditionals/fields">
      <p>Type <strong>John</strong>, or type <strong>Bob</strong> and pick <strong>Now!</strong>, to show the budget.</p>
    </DocsExample>

    <DocsHeading>Rows</DocsHeading>
    <DocsExample file="features/conditionals/rows" />

    <DocsAlert type="info">
      Hidden fields are unmounted, so their validation doesn't block the submit. Their last value stays in the form data.
    </DocsAlert>
  </DocsPage>
</template>
