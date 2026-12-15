<template>
  <DocsPage
    title="Read-only fields"
    description="`readOnly: true` shows the value as a card instead of an input. Read-only fields are not validated."
    :tags="['readOnly', 'submitReadonlyFields']"
  >
    <DocsHeading>Usage</DocsHeading>

    <DocsExample file="features/readonly/readonly">
      <p>
        By default read-only values are submitted too. Set <code>options.submitReadonlyFields</code> to
        <code>false</code> to leave them out, then submit and compare.
      </p>
    </DocsExample>

    <DocsAlert type="tip">
      To hide a field but keep its value in the data, use <code>visible: false</code>.
    </DocsAlert>
  </DocsPage>
</template>
