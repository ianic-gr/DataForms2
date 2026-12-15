<script setup lang="ts">
  import { defineAsyncComponent, type Component } from "vue";
  import { useTheme } from "vuetify";
  import { repoUrl } from "@/docs/nav";
  import { useFormTracker } from "@/docs/useFormTracker";
  import { useDocsSettingsStore } from "@/stores/docsSettingsStore";

  /**
   * A live example, in the style of the Vuetify docs: the rendered example, its source and a debug panel
   * showing the live state of every <DataForm> inside it.
   */
  interface Props {
    /** Path of the example under `src/examples`, without `.vue`, e.g. `fields/text-inputs/text-field`. */
    file: string;
    /** Heading above the example; listed in the page contents. */
    title?: string;
  }

  const props = withDefaults(defineProps<Props>(), { title: undefined });

  const components = import.meta.glob<{ default: Component }>("/src/examples/**/*.vue");
  const sources = import.meta.glob<string>("/src/examples/**/*.vue", { query: "?raw", import: "default" });

  const path = computed(() => `/src/examples/${props.file}.vue`);
  const exists = computed(() => path.value in components);

  const ExampleComponent = computed(() =>
    exists.value ? defineAsyncComponent(components[path.value] as () => Promise<{ default: Component }>) : null
  );

  const settings = useDocsSettingsStore();
  const theme = useTheme();

  const showCode = ref(settings.showCode);
  const showDebug = ref(settings.showDebug);
  const inverted = ref(false);
  const renderKey = ref(0);
  const codeTab = ref<"template" | "script" | "style">("template");
  const source = ref("");

  const { forms, log, addLog, clearLog, store } = useFormTracker();

  const errorCount = computed(() =>
    forms.value.reduce((total, form) => {
      const errors = store.getCurrentForm(form.id)?.errors ?? {};
      return total + Object.values(errors).filter((error) => error !== undefined && error !== "").length;
    }, 0)
  );

  // Show the source the way a user of the package would write it.
  const forDisplay = (raw: string) =>
    raw
      .replaceAll('from "@/types"', 'from "@ianicdev/dataforms2"')
      .replaceAll("@/components/examples/dynamic/alias/index.vue", "./TranslatableInput.vue")
      .replaceAll("@/components/examples/dynamic/", "./");

  const blocks = computed(() => {
    const raw = forDisplay(source.value);
    const pick = (tag: string) => {
      const match = raw.match(new RegExp(`^<${tag}[^>]*>[\\s\\S]*?^</${tag}>`, "gm"));
      return match ? match.join("\n\n") : "";
    };

    return {
      template: pick("template"),
      script: pick("script"),
      style: pick("style"),
    };
  });

  const codeTabs = computed(() =>
    (["template", "script", "style"] as const).filter((name) => blocks.value[name].length)
  );

  watch(
    showCode,
    async (open) => {
      if (!open || source.value || !exists.value) return;
      source.value = await (sources[path.value] as () => Promise<string>)();
      if (!blocks.value[codeTab.value]) codeTab.value = codeTabs.value[0] ?? "template";
    },
    { immediate: true }
  );

  const fullSource = computed(() => forDisplay(source.value));
  const githubUrl = computed(() => `${repoUrl}/blob/main/src/examples/${props.file}.vue`);
  const previewTheme = computed(() =>
    inverted.value ? (theme.current.value.dark ? "light" : "dark") : undefined
  );

  const remount = () => {
    renderKey.value++;
    clearLog();
  };
</script>

<template>
  <section class="docs-example my-8">
    <DocsHeading v-if="title" :level="3">{{ title }}</DocsHeading>

    <div v-if="$slots.default" class="docs-prose mb-4">
      <slot />
    </div>

    <v-alert v-if="!exists" type="error" variant="tonal" border="start">
      Example <code>{{ file }}</code> not found in <code>src/examples</code>.
    </v-alert>

    <v-card v-else variant="outlined" rounded="lg" class="docs-example__card">
      <v-toolbar density="compact" color="transparent" class="docs-example__toolbar px-2">
        <span class="docs-example__file text-medium-emphasis docs-mono ms-2 text-truncate">{{ file }}.vue</span>

        <v-spacer />

        <v-tooltip text="Invert example theme" location="top">
          <template #activator="{ props: tip }">
            <v-btn
              v-bind="tip"
              icon="mdi-theme-light-dark"
              size="small"
              variant="text"
              :active="inverted"
              @click="inverted = !inverted"
            />
          </template>
        </v-tooltip>

        <v-tooltip text="Remount example" location="top">
          <template #activator="{ props: tip }">
            <v-btn v-bind="tip" icon="mdi-refresh" size="small" variant="text" @click="remount" />
          </template>
        </v-tooltip>

        <v-tooltip text="View on GitHub" location="top">
          <template #activator="{ props: tip }">
            <v-btn v-bind="tip" icon="mdi-github" size="small" variant="text" :href="githubUrl" target="_blank" />
          </template>
        </v-tooltip>

        <v-tooltip :text="showDebug ? 'Hide debug panel' : 'Debug: live state, errors & events'" location="top">
          <template #activator="{ props: tip }">
            <v-btn v-bind="tip" size="small" variant="text" icon :active="showDebug" @click="showDebug = !showDebug">
              <v-badge :model-value="errorCount > 0" :content="errorCount" color="error">
                <v-icon icon="mdi-bug-outline" />
              </v-badge>
            </v-btn>
          </template>
        </v-tooltip>

        <v-tooltip :text="showCode ? 'Hide source' : 'View source'" location="top">
          <template #activator="{ props: tip }">
            <v-btn
              v-bind="tip"
              icon="mdi-code-tags"
              size="small"
              variant="text"
              :active="showCode"
              @click="showCode = !showCode"
            />
          </template>
        </v-tooltip>
      </v-toolbar>

      <v-expand-transition>
        <div v-if="showCode" class="docs-example__code">
          <v-divider />
          <v-tabs v-model="codeTab" density="compact" color="primary" class="px-2">
            <v-tab v-for="name in codeTabs" :key="name" :value="name" class="text-none">{{ name }}</v-tab>
          </v-tabs>
          <v-divider />
          <DocsCode
            v-if="source"
            :code="blocks[codeTab] || fullSource"
            lang="vue"
            flat
            max-height="560"
          />
          <v-progress-linear v-else indeterminate color="primary" />
        </div>
      </v-expand-transition>

      <v-divider />

      <v-theme-provider :theme="previewTheme" with-background class="docs-example__preview">
        <div class="pa-4 pa-sm-6">
          <component :is="ExampleComponent" :key="renderKey" />
        </div>
      </v-theme-provider>

      <v-expand-transition>
        <div v-if="showDebug">
          <v-divider />
          <DocsDebugPanel
            :forms="forms"
            :log="log"
            :store="store"
            @clear-log="clearLog"
            @action="(formId, message) => addLog(formId, 'info', message)"
          />
        </div>
      </v-expand-transition>
    </v-card>
  </section>
</template>
