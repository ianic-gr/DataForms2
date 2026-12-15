<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const props: DocsApiRow[] = [
    { name: "id", type: "string", description: "**Required.** Unique form id: the key of the form in the store. Also used in generated CSS classes." },
    { name: "api", type: "FormApi<T>", description: "**Required.** The [form definition](/api/form-definition). May be a `ref` / `computed` for reactive forms." },
    { name: "locale", type: "\"en\" | \"el\" | \"de\" | \"pt\"", default: "\"en\"", description: "Language of the validation messages. Also used by the date-time picker." },
    { name: "localeStrings", type: "object", default: "{}", description: "Stored with the form state for your own use." },
    { name: "options", type: "DataFormOptions", default: "{}", description: "Form behaviour, see below." },
    { name: "veeValidateConfig", type: "object", default: "{}", description: "Merged into vee-validate's `configure()`." },
  ];

  const options: DocsApiRow[] = [
    { name: "submitReadonlyFields", type: "boolean", default: "true", description: "Include `readOnly` fields in the data passed to `submit.click`." },
    { name: "leaveAlertWhenDataChanges", type: "boolean", default: "true", description: "Show the browser “leave site?” prompt when there are unsaved changes." },
  ];

  const models: DocsApiRow[] = [
    { name: "v-model:binder", type: "Partial<T>", description: "The live values. Values present at mount become the initial values; after mount it is the form's own values object, so **mutate it, don't replace it**." },
    { name: "v-model:validation", type: "{ [field]: string | null }", description: "External errors, checked on submit: any non-null entry fails validation and is shown on its field." },
  ];

  const events: DocsApiRow[] = [
    { name: "dataFormSubmit", type: "–", description: "Submit started (after `beforeSubmit`)." },
    { name: "dataFormSubmitSuccess", type: "fields: T", description: "Validation passed and `submit.click` resolved." },
    { name: "dataFormSubmitFailed", type: "–", description: "Validation failed. The page scrolls to the first error." },
    { name: "dataFormSubmitWithErrors", type: "error: unknown", description: "`submit.click` threw or rejected." },
  ];

  const slots: DocsApiRow[] = [
    { name: "buttons", type: "{ submitProps }", description: "Replaces the submit button." },
    { name: "[row.slots]", type: "–", description: "Content rendered inside that row." },
    { name: "[itemSlots[].template]", type: "Vuetify slot props", description: "Custom rendering of a Vuetify slot of a field." },
  ];

  const exposed: DocsApiRow[] = [
    { name: "submit(softSubmit?, force?)", type: "Promise<boolean | undefined>", description: "Run the submit flow; resolves `true` when valid. `softSubmit` validates only; `force` skips validation and calls `click`." },
    { name: "validateOnly()", type: "Promise<boolean | undefined>", description: "Same as `submit(true)`: validate and show the errors without calling `click`." },
    { name: "setLoading(value)", type: "void", description: "Disable all inputs and show the loading state on the submit button." },
    { name: "changeLeaf(index)", type: "void", description: "Switch the open tab / accordion panel." },
    { name: "dataformsStore", type: "DataformsStore", description: "The Pinia store: `getCurrentForm(id)`, `getForms()`, `isFormValid(id)`…" },
  ];

  const domEvents: DocsApiRow[] = [
    { name: "dataFormSubmit", type: "–", description: "Dispatched on `document` when a submit starts." },
    { name: "dataFormSubmitSuccess", type: "{ formID }", description: "Dispatched on `document` after a successful submit." },
    { name: "dataFormSubmitFailed", type: "{ formID }", description: "Dispatched on `document` when validation fails." },
    { name: "changeLeaf", type: "{ leaf }", description: "**Listened**: switches the tab / panel of **every** mounted form." },
  ];

  const refUsage = `<script setup lang="ts">
  import type { DataFormExposed } from "@ianicdev/dataforms2";

  const form = ref<DataFormExposed>();
  const save = () => form.value?.submit();
<\/script>

<template>
  <DataForm id="profile" ref="form" :api="api" />
</template>`;
</script>

<template>
  <DocsPage title="<DataForm>" description="Props, v-models, events, slots and methods of the form component.">
    <DocsHeading>Props</DocsHeading>
    <DocsApiTable :rows="props" />

    <DocsHeading :level="3">options</DocsHeading>
    <DocsApiTable :rows="options" name-header="Option" />

    <DocsHeading>v-models</DocsHeading>
    <DocsApiTable :rows="models" name-header="Binding" no-default />
    <p>See <router-link to="/features/binding">Binding values</router-link>.</p>

    <DocsHeading>Events</DocsHeading>
    <DocsApiTable :rows="events" name-header="Event" type-header="Payload" no-default />

    <DocsHeading>Slots</DocsHeading>
    <DocsApiTable :rows="slots" name-header="Slot" type-header="Props" no-default />

    <DocsHeading>Exposed methods</DocsHeading>
    <DocsCode :code="refUsage" lang="vue" />
    <DocsApiTable :rows="exposed" name-header="Method" type-header="Returns" no-default />

    <DocsHeading>Global DOM events</DocsHeading>
    <p>Useful when the form and the listener are far apart in the component tree:</p>
    <DocsApiTable :rows="domEvents" name-header="Event" type-header="event.detail" no-default />
  </DocsPage>
</template>
