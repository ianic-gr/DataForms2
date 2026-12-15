<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const submit: DocsApiRow[] = [
    { name: "options", type: "object", description: "Props of the submit `v-btn`; `text` is the label, e.g. `{ text: \"Save\", color: \"primary\" }`." },
    { name: "beforeSubmit", type: "(fields) => void | Promise", description: "Runs before validation, on every submit. The place to set external errors." },
    { name: "click", type: "(fields) => void | Promise", description: "Runs after a successful validation with the values. If it throws, `dataFormSubmitWithErrors` is emitted." },
  ];

  const events: DocsApiRow[] = [
    { name: "dataFormSubmit", type: "–", description: "Submit started (after `beforeSubmit`)." },
    { name: "dataFormSubmitSuccess", type: "fields", description: "Validation passed and `submit.click` resolved." },
    { name: "dataFormSubmitFailed", type: "–", description: "Validation failed. The page scrolls to the first error." },
    { name: "dataFormSubmitWithErrors", type: "error", description: "`submit.click` threw or rejected." },
  ];

  const loading = `async click(fields) {
  formRef.value.setLoading(true); // disables the inputs, spinner on the button
  try {
    await save(fields);
  } finally {
    formRef.value.setLoading(false);
  }
}`;
</script>

<template>
  <DocsPage
    title="Submit & events"
    description="`submit` defines the button and the handlers. The form emits an event at every step."
    :tags="['submit', 'beforeSubmit', 'setLoading']"
  >
    <DocsHeading>submit</DocsHeading>
    <DocsApiTable :rows="submit" name-header="Key" no-default />
    <p>
      <code>click</code> receives the values of <strong>all</strong> fields, including read-only ones unless
      <code>options.submitReadonlyFields</code> is <code>false</code>. Omit <code>submit</code> to render no button.
    </p>

    <DocsHeading>Events</DocsHeading>
    <DocsApiTable :rows="events" name-header="Event" type-header="Payload" no-default />

    <DocsExample file="features/submit/events" title="Event order">
      <p>Submit it empty, then valid, then with the switch on.</p>
    </DocsExample>

    <DocsHeading>Loading state</DocsHeading>
    <DocsCode :code="loading" lang="ts" />

    <DocsAlert type="info" title="Unsaved changes">
      By default, leaving the page with unsaved changes shows the browser's “leave site?” prompt. Turn it off with
      <code>:options="{ leaveAlertWhenDataChanges: false }"</code>.
    </DocsAlert>
  </DocsPage>
</template>
