<script setup lang="ts">
  const editRecord = `<script setup lang="ts">
  const binder = ref<Partial<UserDto> | null>(null);

  onMounted(async () => {
    binder.value = await http.get(\`/users/\${id}\`);
  });
<\/script>

<template>
  <!-- mount the form once the data is there -->
  <DataForm v-if="binder" id="user" v-model:binder="binder" :api="api" />
</template>`;
</script>

<template>
  <DocsPage
    title="Binding values"
    description="Read and write the values from outside the form with `v-model:binder`, and show your own errors with `v-model:validation`."
    :tags="['v-model:binder', 'v-model:validation']"
  >
    <DocsHeading>v-model:binder</DocsHeading>
    <p>
      The values present at mount become the initial values (they win over <code>options.default</code>). After mount,
      the binder <strong>is</strong> the form's values object: mutate it, don't replace it.
    </p>

    <DocsExample file="features/binding/binder" title="Two-way binding" />

    <DocsAlert type="warning">
      <code>binder.value.email = "…"</code> works; <code>binder.value = { … }</code> after mount is not picked up.
    </DocsAlert>

    <DocsHeading :level="3">Editing a record</DocsHeading>
    <p>Load the data first, then mount the form with it:</p>
    <DocsCode :code="editRecord" lang="vue" />

    <DocsHeading>Server-side errors</DocsHeading>
    <p>
      <code>v-model:validation</code> is an object of <code>{ [field]: string | null }</code>, checked on submit: every
      non-null entry fails validation and is shown on its field. Set it in <code>submit.beforeSubmit</code>, which runs
      on every submit, and mutate it in place.
    </p>

    <DocsExample file="features/binding/server-errors" title="Errors from the API">
      <p>The fake API rejects the username <strong>admin</strong> and <strong>@example.com</strong> emails.</p>
    </DocsExample>
  </DocsPage>
</template>
