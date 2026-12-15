<script setup lang="ts">
  import type { DataFormLocale, FormApi } from "@/types";
  import { useFormTracker } from "@/docs/useFormTracker";
  import { prettyJson } from "@/docs/utils";

  type Preset = "contact" | "conditionals" | "tabs" | "fluid";

  const STORAGE_KEY = "dataforms-docs:playground";

  const presets: Record<Preset, { title: string; api: object }> = {
    contact: {
      title: "Contact form",
      api: {
        rows: [
          {
            title: "Contact us",
            input: [
              { name: { options: { label: "Name", prependIcon: "mdi-account" }, validation: "required" }, _responsive: { md: 6 } },
              { email: { options: { label: "Email", prependIcon: "mdi-email" }, validation: "required|email" }, _responsive: { md: 6 } },
            ],
          },
          {
            input: [
              {
                topic: {
                  type: "selects",
                  options: { label: "Topic", items: ["Sales", "Support"] },
                  validation: "required",
                },
                message: { type: "textArea", options: { label: "Message" }, validation: "required|min:10" },
              },
            ],
          },
        ],
        submit: { options: { text: "Send", color: "primary", prependIcon: "mdi-send" } },
      },
    },
    conditionals: {
      title: "Conditionals",
      api: {
        rows: [
          {
            input: [
              {
                hasCompany: { type: "switchButton", options: { label: "I represent a company", color: "primary" } },
                company: {
                  options: { label: "Company" },
                  validation: "required",
                  conditionals: [{ hasCompany: true }],
                },
              },
            ],
          },
        ],
        submit: { options: { text: "Continue", color: "primary" } },
      },
    },
    tabs: {
      title: "Tabs",
      api: {
        rows: [
          {
            tabs: {
              options: { header: "Profile" },
              items: [
                { title: "Account", input: [{ username: { options: { label: "Username" }, validation: "required" } }] },
                { title: "Security", input: [{ password: { type: "password", options: { label: "Password" }, validation: "required|min:6" } }] },
              ],
            },
          },
        ],
        submit: { options: { text: "Save", color: "primary" } },
      },
    },
    fluid: {
      title: "Fluid theme",
      api: {
        rows: [
          {
            theme: "Fluid",
            title: "Shipping",
            input: [
              {
                street: { options: { label: "Street" }, validation: "required" },
                city: { options: { label: "City" }, validation: "required" },
                zip: { options: { label: "ZIP" }, validation: "required|digits:5" },
              },
            ],
          },
        ],
        submit: { options: { text: "Ship it", color: "primary" } },
      },
    },
  };

  const saved = localStorage.getItem(STORAGE_KEY);
  const source = ref(saved ?? prettyJson(presets.contact.api));
  const parseError = ref<string | null>(null);
  const api = shallowRef<FormApi | null>(null);
  const renderKey = ref(0);
  const locale = ref<DataFormLocale>("en");
  const submitReadonlyFields = ref(true);
  const submitted = ref<string | null>(null);

  const { forms, log, addLog, clearLog, store } = useFormTracker();

  const apply = () => {
    try {
      const parsed = JSON.parse(source.value) as FormApi;
      if (!parsed || !Array.isArray(parsed.rows)) throw new Error("The api needs a `rows` array.");

      // functions can't live in JSON: add the submit handler here
      parsed.submit = {
        ...(parsed.submit ?? { options: { text: "Submit", color: "primary" } }),
        click: (fields) => {
          submitted.value = prettyJson(fields);
        },
      };

      parseError.value = null;
      api.value = parsed;
      submitted.value = null;
      renderKey.value++;
      localStorage.setItem(STORAGE_KEY, source.value);
    } catch (error) {
      parseError.value = error instanceof Error ? error.message : String(error);
    }
  };

  let timer: ReturnType<typeof setTimeout> | undefined;
  watch(source, () => {
    clearTimeout(timer);
    timer = setTimeout(apply, 600);
  });
  watch([locale, submitReadonlyFields], () => renderKey.value++);

  const loadPreset = (preset: Preset) => {
    source.value = prettyJson(presets[preset].api);
  };

  const format = () => {
    try {
      source.value = prettyJson(JSON.parse(source.value));
    } catch {
      /* the error is already shown */
    }
  };

  onMounted(apply);
</script>

<template>
  <DocsPage
    title="Playground"
    description="Edit a form definition as JSON and watch it render live. The submit handler is added for you; the debug panel shows the form's state."
  >
    <v-row>
      <v-col cols="12" md="6">
        <v-card variant="outlined" rounded="lg" class="docs-example__card h-100 d-flex flex-column">
          <v-toolbar density="compact" class="docs-example__toolbar px-2">
            <span class="text-body-small text-medium-emphasis docs-mono ms-2">api.json</span>
            <v-spacer />
            <v-menu>
              <template #activator="{ props }">
                <v-btn v-bind="props" size="small" variant="text" append-icon="mdi-chevron-down" class="text-none">
                  Presets
                </v-btn>
              </template>
              <v-list density="compact">
                <v-list-item
                  v-for="(preset, key) in presets"
                  :key="key"
                  :title="preset.title"
                  @click="loadPreset(key)"
                />
              </v-list>
            </v-menu>
            <v-btn size="small" variant="text" icon="mdi-format-align-left" title="Format JSON" @click="format" />
          </v-toolbar>
          <v-divider />
          <textarea v-model="source" class="docs-playground__editor docs-mono flex-grow-1" spellcheck="false" />
          <v-alert
            v-if="parseError"
            type="error"
            variant="tonal"
            density="compact"
            rounded="0"
            :text="parseError"
          />
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card variant="outlined" rounded="lg" class="docs-example__card">
          <v-toolbar density="compact" class="docs-example__toolbar px-2">
            <span class="text-body-small text-medium-emphasis ms-2">Preview</span>
            <v-spacer />
            <v-select
              v-model="locale"
              :items="['en', 'el', 'de', 'pt']"
              density="compact"
              variant="plain"
              hide-details
              max-width="90"
              prepend-inner-icon="mdi-translate"
            />
            <v-btn size="small" variant="text" icon="mdi-refresh" title="Remount" @click="renderKey++" />
          </v-toolbar>
          <v-divider />
          <div class="pa-4">
            <DataForm
              v-if="api"
              id="playground"
              :key="renderKey"
              :api="api"
              :locale="locale"
              :options="{ submitReadonlyFields, leaveAlertWhenDataChanges: false }"
            />
          </div>
          <v-alert
            v-if="submitted"
            type="success"
            variant="tonal"
            rounded="0"
            density="compact"
            title="submit.click(fields)"
          >
            <pre class="text-body-small">{{ submitted }}</pre>
          </v-alert>
        </v-card>
      </v-col>
    </v-row>

    <v-card variant="outlined" rounded="lg" class="docs-example__card mt-6">
      <DocsDebugPanel
        :forms="forms"
        :log="log"
        :store="store"
        @clear-log="clearLog"
        @action="(formId, message) => addLog(formId, 'info', message)"
      />
    </v-card>

    <DocsAlert type="info">
      JSON can't hold functions or regular expressions: use string rules (<code>"required|regex:^\\d+$"</code>) and
      copy the definition into your code for event handlers and custom components.
    </DocsAlert>
  </DocsPage>
</template>

<style lang="scss">
  .docs-playground__editor {
    width: 100%;
    min-height: 480px;
    padding: 16px;
    font-size: 0.8125rem;
    line-height: 1.6;
    resize: vertical;
    outline: none;
    color: inherit;
    tab-size: 2;
  }
</style>
