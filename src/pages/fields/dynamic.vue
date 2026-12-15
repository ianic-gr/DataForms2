<script setup lang="ts">
  const fieldComponent = `<script setup lang="ts">
  // receives v-model, error-messages and everything in \`options\`
  const value = defineModel<{ en: string; el: string }>({ required: true });
<\/script>

<template>
  <v-text-field v-model="value.en" v-bind="$attrs" />
</template>`;

  const rowComponent = `<script setup lang="ts">
  import type { Column, FormState } from "@ianicdev/dataforms2";

  const props = defineProps<{ id: string; fields: Column[]; active?: boolean }>();

  // the DataForms Pinia store, provided by <DataForm>
  const store = inject<{ getCurrentForm: (id: string) => FormState | undefined }>("dataformsStore")!;
  const form = computed(() => store.getCurrentForm(props.id));

  // write values: form.value.fields.latitude = 40.63
<\/script>

<template>
  <!-- render the declared fields with DataForms' own renderer -->
  <DataFormInputErrors :form-id="id" :items="fields" />
  <DataFormInput :form-id="id" :items="fields" />
</template>`;
</script>

<template>
  <DocsPage
    title="Custom components"
    description="Plug your own components into a form: as a single field with `type: 'dynamic'`, or as a whole block of a row with `dynamic`."
    :tags="['dynamic']"
  >
    <DocsHeading>As a field</DocsHeading>
    <p>
      Any component that supports <code>v-model</code> can be a field. It receives <code>modelValue</code>,
      <code>error-messages</code> and everything in <code>options</code>; emit <code>update:modelValue</code> to change
      the value. Validation works as for any other field.
    </p>
    <DocsCode :code="fieldComponent" lang="vue" title="TranslatableInput.vue" />

    <DocsExample file="fields/dynamic/dynamic-field" title="Translatable title">
      <p>Click the translate icon to fill in the other languages. <code>requiredAlias</code> needs all of them.</p>
    </DocsExample>

    <DocsHeading>As a row block</DocsHeading>
    <p>
      For maps or composite widgets, set <code>dynamic</code> on a row (or a tab / accordion item). The component
      receives <code>id</code> (the form id), <code>fields</code>, the other keys of <code>dynamic</code> and, inside tabs,
      <code>active</code>. List the fields it renders in <code>dynamic.fields</code>: they are then validated and the
      form switches to their tab on errors.
    </p>
    <DocsCode :code="rowComponent" lang="vue" title="MapPicker.vue" />

    <DocsExample file="fields/dynamic/dynamic-row" title="Map picker">
      <p>Drag the marker: the component writes the coordinates into the form's values.</p>
    </DocsExample>
  </DocsPage>
</template>
