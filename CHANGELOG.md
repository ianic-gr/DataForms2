# Changelog

All notable changes to `@ianicdev/dataforms2` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html). Versions not listed were published without changes worth noting.

## [1.21.1] - 2026-12-17

### Changed

- `moment` is a peer dependency, like `vue`, `vuetify`, `pinia` and `vue-i18n`: the date pickers use your app's copy, and follow a `moment.locale()` you set.
- DataForms2 has no dependencies of its own. vee-validate, defu, DOMPurify and uuid are bundled, as before, and are no longer installed with it, nor are `vue-router`, `core-js` and the other packages only the docs site uses.
- `@mdi/font` is an optional peer dependency.
- The `VeeValidateConfig` type no longer imports vee-validate, so type-checking your app doesn't need it installed. Its `generateMessage` context is exported as `ValidationMessageContext`.

## [1.21.0] - 2026-12-17

### Changed

- Fields follow your app's Vuetify `defaults` (`createVuetify({ defaults: { VTextField: { … } } })`). Plain and Card rows no longer set `variant`, `density`, `singleLine` or `color` on their fields. Breeze and Fluid rows set their look as Vuetify defaults instead of props: your other defaults still apply, and a field's `options` still win.
- Plain and Card fields no longer force `color: "primary"`. Set it in your Vuetify defaults, or in a field's `options`, to keep it.
- `vue`, `vuetify`, `pinia` and `vue-i18n` are peer dependencies. npm no longer installs a second copy for a version your app doesn't match, which kept your Vuetify defaults, theme and icons from reaching the forms: it warns instead.
- Components of `dynamic` fields no longer receive `variant`, `density` and `singleLine` from Breeze and Fluid rows.

### Fixed

- Fields no longer get the row's theme name as their Vuetify `theme` prop, which could keep them from following your app's light / dark theme.

## [1.20.1] - 2026-12-16

### Changed

- Tabs are vertical by default, as documented. The `horizontal` option had no effect before, so tabs always rendered horizontally: set `horizontal: true` to keep them that way.
- Changing the `locale` prop of `<DataForm>` switches the validation messages in place, without remounting the form. Errors already showing are regenerated.

### Fixed

- Fields inside tabs and accordions are disabled while the form is loading, and follow the row's `theme`.
- `appendOuter` is rendered, in the `append` slot after the tooltip or `appendInner`.
- The required `*` marker shows for object validation rules, such as `{ required: true }`.
- Fluid theme labels for `autocomplete` fields, and for field types written in a different case.
- The tabs toolbar header renders in the dark theme.
- Scrolling to the first error after a failed submit.
- A form that mounts while another form with the same `id` is still mounted (e.g. during a route transition) keeps its state when the other one unmounts, and the store no longer throws for a removed form.

## [1.20.0] - 2026-12-15

### Added

- Documentation site in the style of the Vuetify docs: grouped navigation, search (`Ctrl K`), page contents, light / dark / system theme.
- Live examples with their source code and a debug panel (values, errors, registered inputs, event log, validate / submit / loading actions).
- Playground page to edit a form definition as JSON and watch it render live.
- API reference pages for `<DataForm>`, the form definition and the plugin options, a troubleshooting page and this changelog.

### Removed

- The old examples pages and the diagrams page of the demo site.

## [1.19.1] - 2026-12-15

### Added

- Full TypeScript support: pass your DTO to `FormApi<T>` to type-check field names, default values, conditionals and the submitted data. Each field's `options` accept the props of the Vuetify component its `type` renders.

### Fixed

- Column type of the field DTO.

### Removed

- StackBlitz examples.

## [1.18.10] - 2026-11-26

### Changed

- Dependencies updated.

## [1.18.9] - 2026-11-16

### Changed

- Dependencies updated.

## [1.18.8] - 2026-11-03

### Fixed

- Error when initialising the form fields.

## [1.18.5] - 2026-10-27

### Fixed

- Faster loading of the form.

## [1.18.3] - 2026-10-23

### Fixed

- An `undefined` value is treated as an empty function.

## [1.18.2] - 2026-10-19

### Fixed

- Date picker binding of its options.

## [1.18.0] - 2026-10-14

### Changed

- Refactored the types and the field composables.

## [1.17.11] - 2026-10-09

### Changed

- Dependencies updated.

## [1.17.10] - 2026-09-23

### Changed

- `autocomplete="off"` on all fields.

## [1.17.9] - 2026-09-21

### Changed

- Dependencies updated.

## [1.17.8] - 2026-09-03

### Fixed

- Submit button of the file upload.

## [1.17.7] - 2026-09-02

### Added

- File upload: a clear message when the files are ready to upload.

## [1.17.6] - 2026-09-02

### Changed

- File upload gallery updated.

## [1.17.3] - 2026-08-24

### Changed

- Dependencies updated.

## [1.17.2] - 2026-08-04

### Added

- Portuguese (`pt`) translations.

## [1.17.1] - 2026-07-31

### Changed

- **Vuetify 4** is now required.

## [1.16.35] - 2026-07-16

### Fixed

- Validation no longer triggers on a field's default value.

## [1.16.32] - 2026-07-01

### Fixed

- A field with `label: false` showed the field key.

## [1.16.31] - 2026-06-29

### Added

- Translations for the custom validation rules.

## [1.16.30] - 2026-06-19

### Fixed

- Date-time picker value sync.

### Changed

- Dependencies updated.

## [1.16.29] - 2026-06-02

### Fixed

- Recursive update in the date-time field composable.

## [1.16.28] - 2026-05-22

### Fixed

- A clearable date picker showed today's date after clearing.

## [1.16.27] - 2026-05-22

### Added

- `array` validation rule.

## [1.16.26] - 2026-05-06

### Changed

- Read-only fields show the field key when no label is set.

## [1.16.25] - 2026-05-05

### Added

- A `Cannot find component type: <type>` message for unknown field types.

## [1.16.24] - 2026-05-05

### Changed

- Fields use the field key as label when no label is set.

## [1.16.23] - 2026-04-20

### Fixed

- `requiredAlias` rule.

## [1.16.22] - 2026-04-20

### Added

- `requiredAlias` validation rule for translatable values.

## [1.16.21] - 2026-04-20

### Fixed

- Class name of the fields.

### Changed

- Rolled back the Vue version.

## [1.16.19] - 2026-04-07

### Changed

- Dependencies updated.

## [1.16.18] - 2026-03-19

### Changed

- Dependencies updated.

## [1.16.17] - 2026-03-04

### Changed

- Dependencies updated.

## [1.16.16] - 2026-02-26

### Changed

- Dependencies updated.

## [1.16.15] - 2026-02-05

### Fixed

- The initial value of a select is processed to match what the select returns.

## [1.16.14] - 2026-02-04

### Changed

- Dependencies updated.

## [1.16.13] - 2026-01-09

### Added

- Label on the file upload toolbar.

## [1.16.12] - 2026-01-09

### Added

- Missing dialog translations.

## [1.16.11] - 2026-01-09

### Added

- Label on the file upload card.

## [1.16.10] - 2026-01-07

### Added

- **Select All** item in multiple selects.

## [1.16.7] - 2025-12-09

### Fixed

- Date-time field value sync.

## [1.16.6] - 2025-12-08

### Fixed

- Infinite loop in the date-time field composable.

## [1.16.5] - 2025-12-01

### Fixed

- Default value of the date-time field.

## [1.16.4] - 2025-12-01

### Changed

- Dependencies updated.

## [1.16.3] - 2025-11-24

### Added

- Missing translations.

## [1.16.1] - 2025-11-24

### Changed

- Renamed the injected plugin options to `dataformsPluginOptions`.

## [1.16.0] - 2025-11-24

### Added

- Plugin options to replace the default icons.
- Locale support for the UI strings (`@ianicdev/dataforms2/locale`).

## [1.15.2] - 2025-10-29

### Changed

- Field components are imported asynchronously: a form only downloads the types it uses.

## [1.15.0] - 2025-09-08

### Added

- `submit(softSubmit, forceSubmitSuccess)`: force a successful submit without validation.

## [1.14.4] - 2025-08-27

### Changed

- Dependencies updated.

## [1.14.3] - 2025-07-28

### Changed

- New file upload component.

## [1.13.3] - 2025-07-18

### Fixed

- Date picker input format.

## [1.13.2] - 2025-07-11

### Added

- `uuid` validation rule.

## [1.13.1] - 2025-06-25

### Added

- `submitReadonlyFields` form option.

## [1.13.0] - 2025-06-24

### Changed

- The binder was removed from the core.

## [1.12.9] - 2025-06-23

### Changed

- Unsaved changes handling.

## [1.12.6] - 2025-06-06

### Added

- Localised validation messages.

## [1.12.5] - 2025-06-04

### Added

- `submitProps` in the `buttons` slot.

## [1.12.4] - 2025-05-20

### Fixed

- Validation of a clearable field whose value comes from the binder.

## [1.12.3] - 2025-05-20

### Fixed

- The asterisk of required fields now shows on the Card theme too.

## [1.12.2] - 2025-05-15

### Removed

- A forgotten `console.log`.

## [1.12.1] - 2025-05-15

### Added

- `fileUpload` field type.

## [1.11.13] - 2025-05-14

### Fixed

- Input slots inside tabs and accordions.

## [1.11.11] - 2025-05-12

### Changed

- Return values of selects.

## [1.11.10] - 2025-05-08

### Fixed

- Error in `beforeSubmit`.

## [1.11.6] - 2025-05-08

### Fixed

- Binder initialisation.

## [1.11.1] - 2025-05-08

### Changed

- Item slots (`itemSlots`).

## [1.10.11] - 2025-05-07

### Fixed

- Input events error.

## [1.10.10] - 2025-05-07

### Fixed

- Space left by an empty append slot.

## [1.10.9] - 2025-04-25

### Fixed

- Spacing between read-only fields.

## [1.10.8] - 2025-04-25

### Changed

- `visible` property.

## [1.10.5] - 2025-04-24

### Changed

- Removed the root row wrapper.

## [1.10.4] - 2025-04-24

### Added

- `visible` property on fields.

## [1.10.3] - 2025-04-23

### Changed

- The date picker now uses `v-date-input`.

## [1.9.5] - 2025-04-22

### Added

- `validateOnly()`.

### Fixed

- Tab / panel error detection with several forms on a page.

## [1.9.0] - 2025-04-17

### Added

- `<DataFormInputErrors>` component.

## [1.8.0] - 2025-04-15

### Added

- `combobox` and `autocomplete` field types.

## [1.7.2] - 2025-04-03

### Fixed

- Iterable array in the tab / panel error detection.

## [1.7.1] - 2025-04-03

### Fixed

- Tab / panel error detection of input group fields.

## [1.7.0] - 2025-04-01

### Added

- Theme options in the api.

## [1.6.8] - 2025-03-27

### Fixed

- Error when parsing a date format.

## [1.6.7] - 2025-03-25

### Added

- Clearable date pickers.

## [1.6.6] - 2025-03-25

### Fixed

- Date-time field type.

## [1.6.5] - 2025-03-24

### Fixed

- Parse error of date ranges.

## [1.6.3] - 2025-03-24

### Fixed

- Date picker fixes.

## [1.6.2] - 2025-03-24

### Fixed

- Reactivity of the binder.

## [1.6.1] - 2025-03-14

### Changed

- Dependencies updated.

## [1.6.0] - 2025-03-10

### Added

- `dynamic` field type: use your own components as fields.

## [1.5.3] - 2024-12-19

### Added

- Exposed the `submit` function.

## [1.5.2] - 2024-12-16

### Added

- Unsaved state of the form.

## [1.5.1] - 2024-11-27

### Changed

- Field validation.

## [1.5.0] - 2024-11-20

### Added

- `buttons` slot.

## [1.4.3] - 2024-11-19

### Fixed

- Read-only date pickers.

## [1.4.2] - 2024-11-18

### Added

- Read-only fields.

## [1.3.2] - 2024-11-18

### Changed

- The store discards unmounted forms.

## [1.3.1] - 2024-11-11

### Fixed

- Empty row rendered by an item.

## [1.3.0] - 2024-11-04

### Added

- Input groups in tabs and accordions.

## [1.2.0] - 2024-11-01

### Added

- `readOnly` field option.

## [1.1.5] - 2024-11-01

### Changed

- DOM template of the field types.

## [1.1.4] - 2024-10-31

### Fixed

- Date picker validation.

## [1.1.3] - 2024-10-31

### Fixed

- Tab / panel error detection after schema changes.

## [1.1.0] - 2024-10-31

### Added

- Dynamic components inside tabs.

### Fixed

- Routing of the demo site on GitHub Pages.

## [1.0.0] - 2024-10-09

First stable release.

## [0.0.4] - 2024-10-04

### Added

- Error handling in the remaining fields.

## [0.0.3] - 2024-10-02

### Fixed

- Formatted date of the date picker.

## [0.0.1] - 2024-10-02

### Added

- First published version: `textField`, `textArea`, `password`, `numberInput`, `switchButton`, `radioButtons`, `checkBoxes`, `datepicker`, `dateTimePicker` and `fileInput` field types.
- Tabs and accordion layouts, Breeze and Fluid themes.
- Validation and dynamic components.
