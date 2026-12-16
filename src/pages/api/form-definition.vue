<script setup lang="ts">
  import type { DocsApiRow } from "@/components/docs/ApiTable.vue";

  const formApi: DocsApiRow[] = [
    { name: "rows", type: "Row<T>[]", description: "The rows of the form." },
    { name: "submit", type: "Submit<T>", description: "The submit button and its handlers. Omit to render no button." },
  ];

  const row: DocsApiRow[] = [
    { name: "input", type: "Column[]", description: "The columns of the row. Each is an object of `fieldName: FieldDefinition` plus `_responsive`." },
    { name: "title", type: "string | { component, bind? }", description: "Heading above the row, or your own component." },
    { name: "theme", type: "\"Plain\" | \"Card\" | \"Breeze\" | \"Fluid\"", default: "\"Plain\"", description: "Visual theme of the row." },
    { name: "options", type: "object", description: "Props of the theme wrapper." },
    { name: "conditionals", type: "Conditional[]", description: "Show the row only when the conditions match." },
    { name: "slots", type: "string[]", description: "Slots of `<DataForm>` rendered in this row." },
    { name: "tabs", type: "{ options?, items }", description: "Render tabs." },
    { name: "accordion", type: "{ options?, items }", description: "Render expansion panels." },
    { name: "dynamic", type: "{ component, fields?, … }", description: "Render your own component." },
  ];

  const field: DocsApiRow[] = [
    { name: "type", type: "FieldType", default: "\"textField\"", description: "One of the field types. Case-insensitive." },
    { name: "options", type: "object", description: "**Passed to the Vuetify component as props**, plus the keys below." },
    { name: "options.default", type: "any", description: "Initial value of the field." },
    { name: "options.label", type: "string | false", description: "Defaults to the field name; `false` hides it. Required fields get a `*`." },
    { name: "validation", type: "string | object", description: "vee-validate rules, e.g. `\"required|email\"` or `{ mimes: [\"image/*\"] }`." },
    { name: "readOnly", type: "boolean", description: "Show the value as a read-only card. Validation is skipped." },
    { name: "visible", type: "boolean", description: "`false` hides the field but keeps its value." },
    { name: "conditionals", type: "Conditional[]", description: "Show the field only when the conditions match." },
    { name: "tooltip", type: "object", description: "Props of a `v-tooltip` on an info icon after the input, e.g. `{ text, location }`." },
    { name: "appendInner", type: "{ component, options?, text?, onClick? }", description: "A component in the `append` slot (ignored with `tooltip`)." },
    { name: "appendOuter", type: "{ component, options?, text? }", description: "A component in the `append` slot, after the tooltip or `appendInner`." },
    { name: "events", type: "{ onChange?, onSelect?, onBlur?, onClick?, onDelete? }", description: "Callbacks; also bound with `v-on` to the Vuetify component." },
    { name: "itemSlots", type: "{ slot, template }[]", description: "Forward a Vuetify slot of the input to a named slot of `<DataForm>`." },
    { name: "component", type: "Component", description: "`type: \"dynamic\"` only." },
    { name: "preview / onDelete", type: "FilePreview[] / function", description: "`type: \"fileUpload\"` only." },
  ];

  const types: DocsApiRow[] = [
    { name: "textField", type: "v-text-field", description: "[Text inputs](/fields/text-inputs)" },
    { name: "textArea", type: "v-textarea", description: "[Text inputs](/fields/text-inputs)" },
    { name: "password", type: "v-text-field", description: "[Text inputs](/fields/text-inputs)" },
    { name: "numberInput", type: "v-number-input", description: "[Text inputs](/fields/text-inputs)" },
    { name: "selects", type: "v-select", description: "[Selects](/fields/selects)" },
    { name: "autocomplete", type: "v-autocomplete", description: "[Selects](/fields/selects)" },
    { name: "combobox", type: "v-combobox", description: "[Selects](/fields/selects)" },
    { name: "checkBoxes", type: "v-checkbox", description: "[Checkboxes & radios](/fields/checks-radios)" },
    { name: "radioButtons", type: "v-radio-group", description: "[Checkboxes & radios](/fields/checks-radios)" },
    { name: "switchButton", type: "v-switch", description: "[Checkboxes & radios](/fields/checks-radios)" },
    { name: "datepicker", type: "v-date-input", description: "[Date pickers](/fields/date-pickers)" },
    { name: "dateTimePicker", type: "text field + dialog", description: "[Date pickers](/fields/date-pickers)" },
    { name: "fileInput", type: "v-file-input", description: "[File input](/fields/file-input)" },
    { name: "fileUpload", type: "drop zone + gallery", description: "[File upload](/fields/file-upload)" },
    { name: "epic", type: "static content", description: "[Epic](/fields/epic)" },
    { name: "dynamic", type: "your component", description: "[Custom components](/fields/dynamic)" },
  ];

  const submit: DocsApiRow[] = [
    { name: "options", type: "object", description: "Props of the submit `v-btn`; `text` is the label." },
    { name: "beforeSubmit", type: "(fields: T) => void | Promise", description: "Runs before validation." },
    { name: "click", type: "(fields: T) => void | Promise", description: "Runs after a successful validation." },
  ];
</script>

<template>
  <DocsPage
    title="Form definition"
    description="The complete reference of the `api` object passed to `<DataForm>`. Pass your DTO to type it: `FormApi<ContactDto>`."
    :tags="['FormApi<T>']"
  >
    <DocsHeading>FormApi</DocsHeading>
    <DocsApiTable :rows="formApi" name-header="Key" no-default />

    <DocsHeading>Row</DocsHeading>
    <DocsApiTable :rows="row" name-header="Key" />

    <DocsHeading>Field definition</DocsHeading>
    <DocsApiTable :rows="field" name-header="Key" />

    <DocsHeading :level="3">Field types</DocsHeading>
    <DocsApiTable :rows="types" name-header="type" type-header="Renders" no-default />
    <p>Unknown types render <code>Cannot find component type: &lt;type&gt;</code>.</p>

    <DocsHeading>Submit</DocsHeading>
    <DocsApiTable :rows="submit" name-header="Key" no-default />
  </DocsPage>
</template>
