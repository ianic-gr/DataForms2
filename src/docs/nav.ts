/**
 * Docs site navigation. Not part of the library.
 *
 * The order of the items is also the order of the "previous / next" links at the bottom of every page.
 */

export interface DocsNavItem {
  title: string;
  to: string;
  /** Extra words matched by the search dialog. */
  keywords?: string;
  /** Shows a small chip next to the title. */
  badge?: string;
}

export interface DocsNavGroup {
  title: string;
  icon: string;
  items: DocsNavItem[];
}

export const docsNav: DocsNavGroup[] = [
  {
    title: "Getting started",
    icon: "mdi-rocket-launch-outline",
    items: [
      { title: "Introduction", to: "/", keywords: "features overview" },
      { title: "Installation", to: "/getting-started/installation", keywords: "setup vite nuxt npm pinia i18n" },
      { title: "Quick start", to: "/getting-started/quick-start", keywords: "contact form basic example" },
      { title: "Changelog", to: "/changelog", keywords: "release notes versions history what's new" },
    ],
  },
  {
    title: "Fields",
    icon: "mdi-form-textbox",
    items: [
      { title: "Text inputs", to: "/fields/text-inputs", keywords: "textField textArea password numberInput" },
      { title: "Selects", to: "/fields/selects", keywords: "selects autocomplete combobox multiple select all" },
      { title: "Checkboxes & radios", to: "/fields/checks-radios", keywords: "checkBoxes radioButtons switchButton" },
      { title: "Date pickers", to: "/fields/date-pickers", keywords: "datepicker dateTimePicker range multiple moment" },
      { title: "File input", to: "/fields/file-input", keywords: "fileInput files" },
      { title: "File upload", to: "/fields/file-upload", keywords: "fileUpload drag drop gallery preview" },
      { title: "Epic (static content)", to: "/fields/epic", keywords: "epic html text" },
      { title: "Custom components", to: "/fields/dynamic", keywords: "dynamic component map alias translations" },
    ],
  },
  {
    title: "Layout",
    icon: "mdi-view-dashboard-outline",
    items: [
      { title: "Rows & columns", to: "/layout/grid", keywords: "responsive _responsive grid title" },
      { title: "Tabs", to: "/layout/tabs", keywords: "tabs inputGroups changeLeaf" },
      { title: "Accordion", to: "/layout/accordion", keywords: "expansion panels inputGroups" },
      { title: "Themes", to: "/layout/themes", keywords: "Plain Card Breeze Fluid css classes" },
    ],
  },
  {
    title: "Features",
    icon: "mdi-star-four-points-outline",
    items: [
      { title: "Validation", to: "/features/validation", keywords: "vee-validate rules required email uuid" },
      { title: "Conditionals", to: "/features/conditionals", keywords: "show hide and or" },
      { title: "Read-only fields", to: "/features/readonly", keywords: "readOnly submitReadonlyFields" },
      { title: "Binding values", to: "/features/binding", keywords: "v-model binder validation server errors" },
      { title: "Slots", to: "/features/slots", keywords: "buttons itemSlots row slots" },
      { title: "Submit & events", to: "/features/submit", keywords: "beforeSubmit click loading events" },
      { title: "Internationalisation", to: "/features/i18n", keywords: "i18n locale el de pt translations" },
    ],
  },
  {
    title: "API",
    icon: "mdi-code-braces",
    items: [
      { title: "<DataForm>", to: "/api/data-form", keywords: "props events slots exposed methods" },
      { title: "Form definition", to: "/api/form-definition", keywords: "row field submit FieldDefinition FormApi" },
      { title: "Plugin options", to: "/api/plugin-options", keywords: "icons install" },
    ],
  },
  {
    title: "Debug",
    icon: "mdi-bug-outline",
    items: [
      { title: "Playground", to: "/debug/playground", keywords: "json editor live try", badge: "live" },
      { title: "Troubleshooting", to: "/debug/troubleshooting", keywords: "errors pinia i18n icons problems" },
    ],
  },
];

export const docsNavFlat: (DocsNavItem & { group: string })[] = docsNav.flatMap((group) =>
  group.items.map((item) => ({ ...item, group: group.title }))
);

export const repoUrl = "https://github.com/ianic-gr/DataForms2";
export const npmUrl = "https://www.npmjs.com/package/@ianicdev/dataforms2";
