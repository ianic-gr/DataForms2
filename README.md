# DataForms2

[![npm](https://img.shields.io/npm/v/@ianicdev/dataforms2.svg)](https://www.npmjs.com/package/@ianicdev/dataforms2)
[![license](https://img.shields.io/npm/l/@ianicdev/dataforms2.svg)](./LICENSE.md)

**DataForms2** is a Vue 3 plugin that renders complete [Vuetify](https://vuetifyjs.com) forms from a plain JavaScript object.
You describe rows, fields, validation and the submit action in one `api` object, and `<DataForm>` builds the layout, wires up
[vee-validate](https://vee-validate.logaretm.com), tracks the values in a Pinia store and hands you clean data on submit.

- 📚 Live demo & examples: <https://ianic-gr.github.io/DataForms2/>
- 📦 npm: [`@ianicdev/dataforms2`](https://www.npmjs.com/package/@ianicdev/dataforms2)
- 📝 Changelog: [CHANGELOG.md](./CHANGELOG.md)

---

## Table of contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Setup (Vue 3 + Vite)](#setup-vue-3--vite)
- [Setup (Nuxt 3/4)](#setup-nuxt-34)
- [Quick start](#quick-start)
- [The `api` object](#the-api-object)
  - [Rows](#rows)
  - [Fields](#fields)
  - [Field types](#field-types)
  - [Responsive columns](#responsive-columns)
  - [Validation](#validation)
  - [Conditionals](#conditionals)
  - [Tabs, accordions and input groups](#tabs-accordions-and-input-groups)
  - [Dynamic (custom) components](#dynamic-custom-components)
  - [Submit](#submit)
- [`<DataForm>` component reference](#dataform-component-reference)
  - [Props](#props)
  - [v-model bindings](#v-model-bindings)
  - [Events](#events)
  - [Slots](#slots)
  - [Exposed methods (template ref)](#exposed-methods-template-ref)
  - [Global DOM events](#global-dom-events)
- [Plugin options](#plugin-options)
- [Internationalisation](#internationalisation)
- [Themes](#themes)
- [Recipes](#recipes)
- [Troubleshooting](#troubleshooting)
- [Developing DataForms2](#developing-dataforms2)
- [License](#license)

---

## Features

- **Schema-driven** – one object describes the whole form; no per-field boilerplate.
- **16 field types** – text, textarea, password, number, select, autocomplete, combobox, checkboxes, radios, switch,
  date, date-time, file input, drag-and-drop file upload with gallery, static HTML/text blocks, and your own components.
- **Validation built in** – every [`@vee-validate/rules`](https://vee-validate.logaretm.com/v4/guide/global-validators#available-rules)
  rule, plus `uuid`, `array` and `requiredAlias`, with localised messages (en, el, de, pt).
- **Layout** – responsive grid columns, tabs, accordions, input groups and four visual themes.
- **Conditional fields and rows** – show/hide based on other field values (AND/OR logic).
- **Two-way binding** – read and write form values from outside with `v-model:binder`.
- **External validation** – inject your own errors with `v-model:validation`.
- **Read-only mode** – per field, with the option to exclude read-only values from the submitted data.
- **Unsaved-changes guard** – warns the user before leaving the page with unsaved edits.
- **Lazy loaded** – every field type is an async chunk, so you only download what a form uses.

---

## Requirements

DataForms2 does **not** bundle these libraries. Your host app must provide and install them:

| Package     | Version | Why                                                              |
| ----------- | ------- | ---------------------------------------------------------------- |
| `vue`       | `^3.5`  | Framework                                                        |
| `vuetify`   | `^4`    | All rendered components (`VTextField`, `VDateInput`, …)          |
| `pinia`     | `^4`    | Form state lives in a Pinia store (`useDataformsStore`)          |
| `vue-i18n`  | `^11`   | UI strings (`$dataforms.*`) and validation messages              |
| `moment`    | `^2.30` | Date parsing/formatting in the date pickers                      |
| `@mdi/font` | `^7`    | Default icons (`mdi-*`). Optional if you override every icon.    |

> `vue`, `vuetify`, `pinia`, `vue-i18n` and `moment` are **peer dependencies**: install them in your app and register
> Vuetify, Pinia and vue-i18n on it (see below). DataForms2 then uses your app's copy, so your Vuetify defaults, theme
> and icons reach the forms, and the date pickers follow your `moment.locale()`. Make sure your app resolves to a single
> copy of each (see [Troubleshooting](#troubleshooting)).

```bash
npm install vue vuetify pinia vue-i18n moment
```

---

## Installation

```bash
npm install @ianicdev/dataforms2
```

---

## Setup (Vue 3 + Vite)

```ts
// main.ts
import { createApp } from "vue";
import { createPinia } from "pinia";
import { createI18n } from "vue-i18n";
import { createVuetify } from "vuetify";
import "vuetify/styles";
import "@mdi/font/css/materialdesignicons.css";

import DataForms from "@ianicdev/dataforms2";
import "@ianicdev/dataforms2/styles.css";
import { en, el } from "@ianicdev/dataforms2/locale";

import App from "./App.vue";

const i18n = createI18n({
  legacy: false, // required – DataForms2 uses the Composition API (useI18n)
  locale: "en",
  fallbackLocale: "en",
  messages: {
    // DataForms2 strings MUST live under the `$dataforms` key
    en: { $dataforms: en /* , ...your own messages */ },
    el: { $dataforms: el },
  },
});

createApp(App)
  .use(createVuetify())
  .use(createPinia())
  .use(i18n)
  .use(DataForms /* , options – see "Plugin options" */)
  .mount("#app");
```

The plugin registers three global components:

| Component               | Purpose                                                                    |
| ----------------------- | -------------------------------------------------------------------------- |
| `<DataForm>`            | The form renderer. This is what you use 99% of the time.                   |
| `<DataFormInput>`       | Renders a list of field definitions. Useful inside dynamic components.     |
| `<DataFormInputErrors>` | Renders validation errors for a list of field definitions as `v-alert`s.  |

---

## Setup (Nuxt 3/4)

Make sure Vuetify, Pinia (`@pinia/nuxt`) and vue-i18n (`@nuxtjs/i18n`) are already set up in your Nuxt app, then add a plugin:

```ts
// plugins/dataforms.client.ts
import DataForms from "@ianicdev/dataforms2";
import "@ianicdev/dataforms2/styles.css";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(DataForms);
});
```

Files in `plugins/` are registered automatically. The `.client` suffix is recommended because the form uses `window` and
`document` (unsaved-changes guard, scroll-to-error, DOM events).

Add the DataForms2 translations to your i18n messages under `$dataforms` (see [Internationalisation](#internationalisation)):

```ts
// i18n.config.ts
import { en, el } from "@ianicdev/dataforms2/locale";

export default defineI18nConfig(() => ({
  legacy: false,
  messages: {
    en: { $dataforms: en },
    el: { $dataforms: el },
  },
}));
```

If Vite complains about duplicated Vue/Vuetify instances, add `build: { transpile: ["vuetify", "@ianicdev/dataforms2"] }`
to `nuxt.config.ts`.

---

## Quick start

```vue
<script setup>
import { ref } from "vue";

const binder = ref({}); // optional: live, two-way access to the values

const api = {
  rows: [
    {
      title: "Contact us",
      input: [
        {
          name: {
            options: { label: "First name", prependIcon: "mdi-account", clearable: true },
            validation: "required",
          },
          email: {
            options: { label: "Email", prependIcon: "mdi-email" },
            validation: "required|email",
          },
          _responsive: { sm: 12, md: 6 },
        },
      ],
    },
    {
      input: [
        {
          deadline: {
            type: "selects",
            options: {
              label: "When do you need this project?",
              items: [
                { title: "In 1 – 2 months", value: "normal" },
                { title: "Now!", value: "now" },
              ],
            },
            validation: "required",
          },
          comments: {
            type: "textArea",
            options: { label: "Tell us your thoughts" },
          },
        },
      ],
    },
  ],
  submit: {
    options: { text: "Send", color: "primary", prependIcon: "mdi-send" },
    async click(formData) {
      // formData = { name, email, deadline, comments }
      await fetch("/api/contact", { method: "POST", body: JSON.stringify(formData) });
    },
  },
};
</script>

<template>
  <DataForm id="contact-form" v-model:binder="binder" :api="api" />
</template>
```

> **`id` must be unique** among the forms mounted at the same time – it is the key of the form in the store.

---

## The `api` object

```ts
interface DataFormApi {
  rows: Row[];
  submit?: Submit; // omit to render no submit button
}
```

### Rows

Each row is a Vuetify `<v-row>`. A row can contain any combination of the keys below.

| Key            | Type                                         | Description                                                                                           |
| -------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `input`        | `Column[]`                                   | The columns of the row. Each column is an object of `fieldName: FieldDefinition`.                     |
| `title`        | `string \| { component, bind? }`             | Heading (`<h2>`) above the row, or a custom component rendered with `bind` as props.                 |
| `theme`        | `"Plain" \| "Fluid" \| "Breeze" \| "Card"`   | Visual theme of the row. Default `"Plain"`. See [Themes](#themes).                                   |
| `options`      | `object`                                     | Props for the theme wrapper (e.g. `v-card` props when `theme: "Card"`).                               |
| `conditionals` | `Conditional[]`                              | Show the whole row only when the conditions match. See [Conditionals](#conditionals).                 |
| `slots`        | `string[]`                                   | Names of slots on `<DataForm>` to render in this row. See [Slots](#slots).                            |
| `tabs`         | `{ options?, items: SubLayoutItem[] }`       | Render tabs. See [Tabs, accordions and input groups](#tabs-accordions-and-input-groups).              |
| `accordion`    | `{ options?, items: SubLayoutItem[] }`       | Render expansion panels.                                                                              |
| `dynamic`      | `{ component, fields?, ...props }`           | Render your own component inside the row. See [Dynamic components](#dynamic-custom-components).       |

### Fields

A **column** is an object whose keys are the field names (these become the keys of the submitted data) plus an optional
`_responsive` key. Several fields in one column stack vertically.

```js
{
  email: { /* FieldDefinition */ },
  phone: { /* FieldDefinition */ },
  _responsive: { sm: 12, md: 6 },
}
```

**FieldDefinition**

| Key            | Type                                              | Description                                                                                                                  |
| -------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `type`         | `string`                                          | One of the [field types](#field-types). Case-insensitive. Default `"textField"`.                                              |
| `options`      | `object`                                          | **Passed straight to the Vuetify component as props** (`label`, `hint`, `prependIcon`, `items`, `multiple`, `clearable`…), plus the DataForms keys below. |
| `options.default` | `any`                                          | Initial value of the field.                                                                                                  |
| `options.label`   | `string \| false`                              | Label. Defaults to the field name. `false` hides it. A `*` is appended automatically to required fields.                    |
| `validation`   | `string \| object`                                | vee-validate rules, e.g. `"required\|min:4\|email"` or `{ mimes: ["image/*"] }`. See [Validation](#validation).              |
| `readOnly`     | `boolean`                                         | Show the value as a read-only card instead of an input. Validation is skipped.                                               |
| `visible`      | `boolean`                                         | `false` hides the field (`d-none`) but keeps its value in the form data.                                                     |
| `conditionals` | `Conditional[]`                                   | Show the field only when the conditions match.                                                                               |
| `tooltip`      | `object`                                          | Props for a `v-tooltip` shown on an info icon after the input, e.g. `{ text: "Help", location: "bottom" }`.                |
| `appendInner`  | `{ component, options?, text?, onClick? }`        | Render a component in the `append` slot (ignored when `tooltip` is set).                                                     |
| `appendOuter`  | `{ component, options?, text? }`                  | Render a component in the `append` slot, after the tooltip or `appendInner`.                                                 |
| `events`       | `{ onChange?, onSelect?, onBlur?, onClick?, onDelete? }` | Callbacks. `onChange(value)` fires on every value change; all handlers are also bound with `v-on` to the Vuetify component. |
| `itemSlots`    | `{ slot: string, template: string }[]`            | Forward a Vuetify slot (`slot`) of this input to a named slot on `<DataForm>` (`template`). See [Slots](#slots).             |
| `component`    | `Component`                                       | Only for `type: "dynamic"`.                                                                                                  |
| `preview`, `onDelete` | `array`, `function`                        | Only for `type: "fileUpload"`.                                                                                               |

### Field types

| `type`           | Renders                  | Notes                                                                                                                                         |
| ---------------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `textField`      | `v-text-field`           | Default.                                                                                                                                      |
| `textArea`       | `v-textarea`             |                                                                                                                                               |
| `password`       | `v-text-field`           | With a show/hide toggle.                                                                                                                      |
| `numberInput`    | `v-number-input`         |                                                                                                                                               |
| `selects`        | `v-select`               | `items: [{ title, value }]`. With `multiple: true` a **Select All** item is added. Returns the `value`s unless `returnObject: true`.          |
| `autocomplete`   | `v-autocomplete`         | Same behaviour as `selects`.                                                                                                                  |
| `combobox`       | `v-combobox`             | Free-text entries are shown as dark chips, known items as primary chips.                                                                      |
| `checkBoxes`     | one `v-checkbox` per item | `items: ["a", "b"]` or `[{ label \| text, value }]`. Value is an array.                                                                      |
| `radioButtons`   | `v-radio-group`          | `list` (or `items`): `[{ label, value }]`.                                                                                                    |
| `switchButton`   | `v-switch`               |                                                                                                                                               |
| `datepicker`     | `v-date-input`           | `format` (display), `returnFormat` (stored value, default `MM-DD-YYYY`), `datepicker: { multiple: true \| "range", allowedDates, … }`. Formats use [moment](https://momentjs.com/docs/#/displaying/format/) tokens. |
| `dateTimePicker` | text field + dialog      | Date and time tabs. `format`, `returnFormat` (default `MM-DD-YYYY HH:mm`), `datepicker: {…}`, `timepicker: {…}`.                            |
| `fileInput`      | `v-file-input`           | Value is a `File` (or `File[]` with `multiple`).                                                                                              |
| `fileUpload`     | drop zone + gallery      | `options.multiple`, `options.filterByType` (e.g. `"image/*"`), `options.maxFileSize` (bytes). `preview: [{ id, file: url }]` shows existing files; `onDelete(file)` is called when the user removes one. |
| `epic`           | static content           | Not an input. `options.text` (plain text) or `options.html` (sanitised with DOMPurify).                                                     |
| `dynamic`        | your `component`         | Your component receives `v-model`, `error-messages` and all `options` as props. See below.                                                   |

Unknown types render `Cannot find component type: <type>`.

### Responsive columns

Every column is a `<v-col cols="12">`. Put any `v-col` breakpoint props in `_responsive`:

```js
input: [
  { first: {...}, _responsive: { sm: 12, md: 6 } },
  { last:  {...}, _responsive: { sm: 12, md: 6 } },
]
```

### Validation

DataForms2 registers **all** rules from [`@vee-validate/rules`](https://vee-validate.logaretm.com/v4/guide/global-validators#available-rules)
(`required`, `email`, `min`, `max`, `numeric`, `regex`, `mimes`, `size`, `confirmed`, …) plus three custom rules:

| Rule            | Passes when                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------- |
| `uuid`          | The value is empty or a valid UUID (v1–v5).                                                    |
| `array`         | The value is an array.                                                                         |
| `requiredAlias` | Every nested translation string is non-empty, e.g. `{ title: { en: "Hi", el: "Γεια" } }`.      |

```js
validation: "required|min:4|max:24|email"
validation: { mimes: ["application/zip", "text/xml"] }
```

Error messages are generated in the form's `locale` (`en`, `el`, `de`, `pt`) and use the field label as the field name.
To customise vee-validate itself, pass the `veeValidateConfig` prop (merged into vee-validate's `configure()`):

```vue
<DataForm id="f" :api="api" :vee-validate-config="{ validateOnInput: true }" />
```

For **server-side or cross-field errors** use `v-model:validation` or `submit.beforeSubmit` – see [Recipes](#recipes).

### Conditionals

`conditionals` is an array of objects. **Objects are OR-ed, keys inside an object are AND-ed.** A value matches when it is
strictly equal to the field value, or – for array fields such as multi-selects or checkboxes – when the array includes it.

```js
budget: {
  options: { label: "Budget" },
  // show if (name === "Bob" AND deadline === "now") OR name === "John"
  conditionals: [{ name: "Bob", deadline: "now" }, { name: "John" }],
},
```

The same works on rows. Hidden fields are unmounted, so their validation rules don't block submission.

### Tabs, accordions and input groups

```js
rows: [
  {
    tabs: {
      options: { header: "Checkout", color: "cyan", horizontal: false, toolbar: {} },
      items: [
        {
          title: "Personal information",
          input: [{ name: { validation: "required" } }],
          inputGroups: [
            {
              title: "Billing contact",
              options: { variant: "tonal" }, // v-card props
              input: [{ billingName: { validation: "required" } }],
            },
          ],
        },
        { title: "Payment", input: [{ payment: { type: "radioButtons", options: { list: [...] } } }] },
      ],
    },
  },
]
```

- `accordion: { items: [...] }` takes the same `items` shape and renders `v-expansion-panels`.
- Each item accepts `title`, `input`, `inputGroups` and `dynamic`.
- **On a failed submit the form switches to the first tab/panel that contains an error.** For fields rendered by a
  `dynamic` component, list them in `dynamic.fields` so this works.
- Switch tabs programmatically with `formRef.value.changeLeaf(index)`.

### Dynamic (custom) components

**As a field** – any component that supports `v-model` can become a field:

```js
import TranslatableInput from "./TranslatableInput.vue";

title: {
  type: "dynamic",
  component: TranslatableInput,
  options: { label: "Title", default: { en: "", el: "" } }, // passed as props
  validation: "requiredAlias",
}
```

Your component receives `modelValue`, `error-messages` and everything in `options` as props/attrs; emit
`update:modelValue` to change the value.

**As a row (or tab item) block** – for things like maps or composite widgets:

```js
{
  dynamic: {
    component: MapPicker,
    fields: [ { latitude: { validation: "required" } }, { longitude: { validation: "required" } } ],
    // any other keys are passed as props too
  },
}
```

The component receives `id` (the form id), `fields`, the rest of the `dynamic` object and, inside tabs/accordions,
`active` (whether its tab is open). Inside it you can:

```vue
<script setup>
const props = defineProps({ id: String, fields: Array, active: Boolean });
const store = inject("dataformsStore");               // the DataForms Pinia store
const form = computed(() => store.getCurrentForm(props.id));
// write values: form.value.fields.latitude = 40.63
</script>

<template>
  <!-- render the declared fields with DataForms' own renderer -->
  <DataFormInput :items="fields" :form-id="id" />
</template>
```

### Submit

| Key            | Type                               | Description                                                                                                  |
| -------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `options`      | `object`                           | Props for the submit `v-btn` – use `text` for the label, e.g. `{ text: "Save", color: "primary", prependIcon: "mdi-content-save" }`. |
| `beforeSubmit` | `(fields) => void \| Promise`      | Runs before validation. Ideal place to set external errors via `v-model:validation`.                         |
| `click`        | `(fields) => void \| Promise`      | Runs after successful validation with the form values. If it throws/rejects, `dataFormSubmitWithErrors` is emitted. |

`click` receives the values of **all** fields (including read-only ones, unless `options.submitReadonlyFields` is `false`).
Use `setLoading(true)` via a template ref to disable the inputs and show a spinner on the button while you save.

---

## `<DataForm>` component reference

### Props

| Prop                | Type     | Default | Description                                                                                      |
| ------------------- | -------- | ------- | ------------------------------------------------------------------------------------------------ |
| `id`                | `string` | –       | **Required.** Unique form id. Also used in generated CSS classes.                                |
| `api`               | `object` | –       | **Required.** The [form definition](#the-api-object). May be a `ref`/`computed` for reactive forms. |
| `locale`            | `string` | `"en"`  | Language of validation messages: `en`, `el`, `de`, `pt`. Also used by the date-time picker.      |
| `localeStrings`     | `object` | `{}`    | Stored with the form state for your own use.                                                     |
| `options`           | `object` | see below | Form behaviour.                                                                                |
| `veeValidateConfig` | `object` | `{}`    | Merged into vee-validate's `configure()`.                                                         |

`options`:

| Option                      | Default | Description                                                                         |
| --------------------------- | ------- | ----------------------------------------------------------------------------------- |
| `submitReadonlyFields`      | `true`  | Include `readOnly` fields in the data passed to `submit.click`.                     |
| `leaveAlertWhenDataChanges` | `true`  | Show the browser "leave site?" prompt when there are unsaved changes.               |

### v-model bindings

| Binding              | Description                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `v-model:binder`     | The live form values object. Values present at mount become the initial values (they win over `options.default`); after mount it is the form's own values object, so **mutate it, don't replace it**. You can also bind your own inputs to it (see the `slots` example). |
| `v-model:validation` | `{ [fieldName]: string \| null }`. Checked on submit: any non-null entry fails validation and is shown on that field. Mutate the object (e.g. in `submit.beforeSubmit`) rather than replacing it. |

### Events

| Event                      | Payload           | When                                                           |
| -------------------------- | ----------------- | -------------------------------------------------------------- |
| `dataFormSubmit`           | –                 | Submit started (after `beforeSubmit`).                         |
| `dataFormSubmitSuccess`    | `fields`          | Validation passed and `submit.click` resolved.                 |
| `dataFormSubmitFailed`     | –                 | Validation failed. The page scrolls to the first error.        |
| `dataFormSubmitWithErrors` | `error`           | `submit.click` threw or rejected.                              |

```vue
<DataForm id="f" :api="api" @data-form-submit-success="onSaved" @data-form-submit-failed="notify('Check the form')" />
```

### Slots

| Slot                       | Props             | Description                                                                                                      |
| -------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| `buttons`                  | `{ submitProps }` | Replaces the submit button. Bind `submitProps` to your own `v-btn` to keep `type="submit"` and `submit.options`. |
| *any name in `row.slots`*  | –                 | Arbitrary content rendered inside that row.                                                                      |
| *any `itemSlots[].template`* | Vuetify slot props (+ `active` in tabs) | Custom rendering for a Vuetify slot of a field.                                         |

```js
// api
rows: [
  { slots: ["intro"] },
  { input: [{ country: { type: "autocomplete", options: { items }, itemSlots: [{ slot: "item", template: "countryItem" }] } }] },
]
```

```vue
<DataForm id="f" :api="api">
  <template #intro><p>Please fill in all fields.</p></template>

  <template #countryItem="{ props, item }">
    <v-list-item v-bind="props" :title="item.title" :subtitle="item.value" />
  </template>

  <template #buttons="{ submitProps }">
    <v-btn variant="text" @click="cancel">Cancel</v-btn>
    <v-btn v-bind="submitProps" />
  </template>
</DataForm>
```

### Exposed methods (template ref)

```vue
<script setup>
const form = ref();
</script>
<template><DataForm id="f" ref="form" :api="api" /></template>
```

| Method / property                          | Description                                                                                     |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `submit(softSubmit = false, force = false)` | Run the submit flow. Resolves `true` when valid. `softSubmit` validates only; `force` skips validation and calls `click`. |
| `validateOnly()`                           | Same as `submit(true)` – validate and show errors without calling `click`.                      |
| `setLoading(boolean)`                      | Disable all inputs and show the loading state on the submit button.                             |
| `changeLeaf(index)`                        | Switch the open tab/accordion panel.                                                            |
| `dataformsStore`                           | The Pinia store (`getCurrentForm(id)`, `getForms()`, `isFormValid(id)`, …).                    |

### Global DOM events

The form also dispatches events on `document`, useful when the form and the listener are far apart in the component tree:

| Event                   | `event.detail`      |
| ----------------------- | ------------------- |
| `dataFormSubmit`        | –                   |
| `dataFormSubmitSuccess` | `{ formID }`        |
| `dataFormSubmitFailed`  | `{ formID }`        |
| `changeLeaf` (listened) | `{ leaf }` – switches tabs/panels in **all** mounted forms |

---

## Plugin options

All options are optional and deep-merged with the defaults. Use them to replace the default MDI icons (e.g. if you use
another icon set):

```ts
app.use(DataForms, {
  icons: {
    alert: "mdi-alert-circle",
    close: "mdi-close",
    eye: "mdi-eye",
    eyeOff: "mdi-eye-off",
    information: "mdi-information",
    fileUpload: {
      file: "mdi-file",
      upload: "mdi-upload-circle",
      documentRemove: "mdi-file-document-remove",
      delete: "mdi-delete",
      cloudUpload: "mdi-cloud-upload",
      gallery: {
        plus: "mdi-plus",
        minus: "mdi-minus",
        rotateCCW: "mdi-rotate-left",
        rotateCW: "mdi-rotate-right",
      },
    },
    alias: { translate: "mdi-translate-variant" },
  },
});
```

The merged options are available to your own components via `inject("dataformsPluginOptions")`.

---

## Internationalisation

There are two independent sets of strings:

1. **UI strings** (buttons, "Select All", file-upload texts, custom rule messages) come from **your app's vue-i18n
   instance** under the `$dataforms` key. They follow the app's current i18n locale.

   ```ts
   import { en, el, de, pt } from "@ianicdev/dataforms2/locale";

   messages: {
     en: { $dataforms: en },
     el: { $dataforms: el },
   }
   ```

   To override or add a language, spread and change the keys (see `lib/locale/en.js` for the full list):

   ```ts
   fr: { $dataforms: { ...en, global: { submit: "Envoyer", cancel: "Annuler" } } }
   ```

2. **Validation messages** (`required`, `email`, …) come from `@vee-validate/i18n` and follow the form's **`locale` prop**
   (`en`, `el`, `de`, `pt`). Changing the prop switches them in place: errors already showing are regenerated.

---

## Themes

Set `theme` per row:

| Theme    | Look                                                                                       |
| -------- | ------------------------------------------------------------------------------------------ |
| `Plain`  | Default. Inputs as your Vuetify defaults set them, `*` appended to required labels, row `title` as `<h2>`. |
| `Card`   | Like Plain, wrapped in a `v-card`; `row.options` are passed to the card.                  |
| `Breeze` | Outlined inputs with an uppercase label above each field.                                 |
| `Fluid`  | Compact, outlined, single-line inputs with the label in a fixed-width column on the left. |

Fields follow your app's Vuetify [defaults](https://vuetifyjs.com/en/features/global-configuration/):

```ts
createVuetify({
  defaults: {
    VTextField: { variant: "outlined", color: "primary" },
    VSelect: { variant: "outlined", color: "primary" },
  },
});
```

Plain and Card set nothing on their fields. Breeze and Fluid set their look (`variant`, and for Fluid `density` and
`singleLine`) as Vuetify defaults for the field components, so they replace your defaults for those props only. Props
in a field's `options` always win.

Every field also gets CSS classes you can target:
`dataforms-field`, `dataforms-<type>--<formId>_<field>`, `dataforms-<type>--<formId>`, `dataforms-<type>--<field>`.
Layout wrappers use `dataforms-row`, `dataforms-input`, `dataforms-actions-row`, `sublayout-tabs`, `dataforms-inputGroups`.

---

## Recipes

**Edit an existing record** – load the data first, then mount the form with it in the binder. The binder is merged into
the form state **on mount**; after that it points to the live form values, so mutate it (don't replace it):

```vue
<script setup>
const binder = ref(null);
onMounted(async () => {
  binder.value = await http.get(`/users/${id}`);
});
</script>

<template>
  <DataForm v-if="binder" id="user" v-model:binder="binder" :api="api" />
</template>
```

```js
// later, to change a value programmatically:
binder.value.email = "new@example.com";   // ✅ mutate
// binder.value = { ... }                  // ❌ replacing the object is not picked up after mount
```

**Show server-side errors** – `beforeSubmit` runs on every submit (including `validateOnly()`), and the `validation`
object must be mutated rather than replaced:

```js
const formRef = ref();
const validation = ref({});
let serverErrors = {};

const api = {
  rows: [/* ... */],
  submit: {
    beforeSubmit() {
      for (const key in validation.value) delete validation.value[key];
      Object.assign(validation.value, serverErrors); // empty on a normal submit
      serverErrors = {};
    },
    async click(fields) {
      try {
        await save(fields);
      } catch (e) {
        serverErrors = e.response.data.errors;   // { email: "Already taken" }
        await formRef.value.validateOnly();       // re-run validation to show them on the fields
      }
    },
  },
};
```

```vue
<DataForm id="user" ref="formRef" v-model:validation="validation" :api="api" />
```

**Reactive form definition** (e.g. options loaded from an API) – make `api` a `computed`:

```js
const countries = ref([]);
const api = computed(() => ({
  rows: [{ input: [{ country: { type: "autocomplete", options: { items: countries.value } } }] }],
}));
```

**Loading state while saving**:

```js
async click(fields) {
  formRef.value.setLoading(true);
  try { await save(fields); } finally { formRef.value.setLoading(false); }
}
```

**Disable the "unsaved changes" prompt**:

```vue
<DataForm id="search" :api="api" :options="{ leaveAlertWhenDataChanges: false }" />
```

---

## Troubleshooting

| Symptom                                                         | Fix                                                                                                                                         |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `getActivePinia()` was called but there was no active Pinia     | Install Pinia on the app **before** rendering a `<DataForm>`.                                                                               |
| `Must be called at the top of a setup function` / `useI18n` errors | Install vue-i18n with `legacy: false`.                                                                                                   |
| Texts like `$dataforms.select.selectAll` show up literally      | Add the locale messages under the `$dataforms` key (see [Internationalisation](#internationalisation)).                                    |
| Icons are empty squares                                         | Import `@mdi/font/css/materialdesignicons.css` or override the icons in the [plugin options](#plugin-options).                             |
| Inputs render unstyled                                          | Import `vuetify/styles` and `@ianicdev/dataforms2/styles.css`.                                                                               |
| Vuetify components don't get the app theme, `inject()` warnings, or "multiple Vue copies" errors | The host app is loading two copies of `vue`/`vuetify`/`pinia` (common with `npm link`). Add `resolve: { dedupe: ["vue", "vuetify", "pinia", "vue-i18n"] }` to the host's `vite.config`. |
| Fields ignore the `defaults` of `createVuetify()`               | Update to 1.21.0 or later, and check that `npm ls vuetify` shows a single copy. In Breeze and Fluid rows, the theme's `variant` (and Fluid's `density` / `singleLine`) replace yours: set them in the field's `options`. |
| Two forms share values                                          | Give each `<DataForm>` a unique `id`.                                                                                                        |
| `Cannot find component type: X`                                 | Check the spelling of `type` (see [Field types](#field-types)).                                                                             |
| Fields inside a tab don't open on error                         | For fields rendered by a `dynamic` component, list them in `dynamic.fields`.                                                                |

---

## Developing DataForms2

```bash
git clone https://github.com/ianic-gr/DataForms2.git
cd DataForms2
npm install
npm run dev          # docs site with live examples at http://localhost:3000
```

| Script                | Description                                                                |
| --------------------- | -------------------------------------------------------------------------- |
| `npm run dev`         | Start the docs site with live examples at http://localhost:3000. |
| `npm run build`       | Type-check and build the library into `dist/` (ESM + CJS + CSS).           |
| `npm run build:pages` | Build the demo site for GitHub Pages.                                      |
| `npm run deploy`      | Publish `dist/` to the `gh-pages` branch.                                  |
| `npm run type-check`  | Run `vue-tsc`.                                                              |
| `npm run lint`        | ESLint with `--fix`.                                                        |
| `npm run update`      | Interactively update dependencies.                                          |

### Project layout

```
src/
  plugins/dataforms.js        # library entry: install(), global components, plugin options
  components/form/            # <DataForm> and row rendering
  components/subLayout/       # input grid, field wrapper, tabs, accordion, input groups, errors
  components/types/           # one component per field type
  components/theme/           # Plain, Card, Breeze, Fluid
  components/fileUpload/      # upload dialog, toolbar, gallery
  composables/                # field state, conditionals, date handling, events, slots
  stores/dataFormsStore.js    # Pinia store holding every mounted form
  pages/                      # docs site pages (not part of the library)
  examples/                   # live examples shown by <DocsExample file="…">
  components/docs/, docs/     # docs site components, navigation and debug helpers
lib/
  index.d.ts                  # published type declarations
  locale/                     # published translations (@ianicdev/dataforms2/locale)
```

Only `dist/` and `lib/` are published. `vue`, `vuetify`, `pinia`, `vue-i18n` and `moment` are kept external in the build.

### Adding a field type

1. Create `src/components/types/MyType.vue`. Use `useFieldType(props)` for the value/store sync and `useField()` from
   vee-validate for validation – copy `TextField.vue` as a starting point.
2. Register it in `src/composables/useInputFieldComponents.ts`.
3. Add an example under `src/examples/` and show it on a docs page with `<DocsExample file="…" />`
   (add new pages to the navigation in `src/docs/nav.ts`).

### Testing changes in a host project

Build first – the host consumes `dist/`, not `src/`.

```bash
# in DataForms2
npm run build
npm link

# in the host project
npm link @ianicdev/dataforms2
```

Or, without symlinks, install the folder/tarball directly:

```bash
npm install ../DataForms2            # file: dependency
# or
npm pack                             # in DataForms2 → ianicdev-dataforms2-x.y.z.tgz
npm install ../DataForms2/ianicdev-dataforms2-x.y.z.tgz
```

When linking, add `resolve.dedupe` to the host's Vite config (see [Troubleshooting](#troubleshooting)) and rerun
`npm run build` after every change (or `npx vite build --watch`).

### Releasing

```bash
npm version patch     # or minor / major – bumps package.json and creates a git tag
npm run build
npm publish           # publishes publicly to npmjs.org (see publishConfig)
git push --follow-tags
```

Then update the host projects with `npm install @ianicdev/dataforms2@latest`.

---

## License

[MIT](./LICENSE.md)
