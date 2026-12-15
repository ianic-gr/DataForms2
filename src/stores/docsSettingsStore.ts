// Settings of the docs site (not part of the library), persisted in localStorage.
import { defineStore } from "pinia";
import { ref, watch } from "vue";

export type DocsThemeMode = "light" | "dark" | "system";

interface DocsSettings {
  theme: DocsThemeMode;
  /** Open the source code of every example by default. */
  showCode: boolean;
  /** Open the debug panel of every example by default. */
  showDebug: boolean;
  /** Also print the debug panel's event log to the browser console. */
  logToConsole: boolean;
  /** vue-i18n locale of the DataForms UI strings. */
  uiLocale: string;
}

const STORAGE_KEY = "dataforms-docs:settings";

const defaults: DocsSettings = {
  theme: "system",
  showCode: false,
  showDebug: false,
  logToConsole: false,
  uiLocale: "en",
};

const load = (): DocsSettings => {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") };
  } catch {
    return { ...defaults };
  }
};

export const useDocsSettingsStore = defineStore("docsSettings", () => {
  const initial = load();

  const theme = ref<DocsThemeMode>(initial.theme);
  const showCode = ref(initial.showCode);
  const showDebug = ref(initial.showDebug);
  const logToConsole = ref(initial.logToConsole);
  const uiLocale = ref(initial.uiLocale);

  watch([theme, showCode, showDebug, logToConsole, uiLocale], () => {
    const settings: DocsSettings = {
      theme: theme.value,
      showCode: showCode.value,
      showDebug: showDebug.value,
      logToConsole: logToConsole.value,
      uiLocale: uiLocale.value,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  });

  const reset = () => {
    theme.value = defaults.theme;
    showCode.value = defaults.showCode;
    showDebug.value = defaults.showDebug;
    logToConsole.value = defaults.logToConsole;
    uiLocale.value = defaults.uiLocale;
  };

  return { theme, showCode, showDebug, logToConsole, uiLocale, reset };
});
