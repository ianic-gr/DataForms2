<template>
  <DocsPage
    title="Accordion"
    description="`accordion` takes the same `items` as tabs and renders them as `v-expansion-panels`. Its `options` are the panels' props."
    :tags="['row.accordion']"
  >
    <DocsHeading>Usage</DocsHeading>

    <DocsExample file="layout/accordion/panels">
      <p>Submit with the panels closed: the panel with the first error opens.</p>
    </DocsExample>

    <DocsAlert type="tip">
      Items accept <code>title</code>, <code>input</code>, <code>inputGroups</code> and <code>dynamic</code>, exactly
      like <router-link to="/layout/tabs">tabs</router-link>.
    </DocsAlert>
  </DocsPage>
</template>
