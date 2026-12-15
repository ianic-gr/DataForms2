<script setup lang="ts">
  import { storeToRefs } from "pinia";
  import { useDataformsStore } from "@/stores/dataFormsStore";
  import { useDocsSettingsStore } from "@/stores/docsSettingsStore";

  const open = defineModel<boolean>({ default: false });

  const settings = useDocsSettingsStore();
  const { theme, showCode, showDebug, logToConsole, uiLocale } = storeToRefs(settings);
  const dataformsStore = useDataformsStore();

  const themes = [
    { value: "light", icon: "mdi-white-balance-sunny", title: "Light" },
    { value: "dark", icon: "mdi-weather-night", title: "Dark" },
    { value: "system", icon: "mdi-desktop-tower-monitor", title: "System" },
  ];

  const locales = [
    { value: "en", title: "English" },
    { value: "el", title: "Ελληνικά" },
    { value: "de", title: "Deutsch" },
    { value: "pt", title: "Português" },
  ];

  const mountedForms = computed(() => dataformsStore.forms.map((form) => form.id));
</script>

<template>
  <v-navigation-drawer v-model="open" location="right" temporary width="340" :order="-1">
    <v-toolbar density="comfortable" color="transparent">
      <v-toolbar-title class="text-title-medium font-weight-bold">
        <v-icon icon="mdi-cog-outline" class="me-2" />Settings
      </v-toolbar-title>
      <v-btn icon="mdi-close" variant="text" @click="open = false" />
    </v-toolbar>

    <v-divider />

    <div class="pa-4">
      <div class="text-label-small text-uppercase docs-overline">Theme</div>
      <v-btn-toggle v-model="theme" mandatory divided variant="outlined" color="primary" class="w-100" rounded="lg">
        <v-btn v-for="item in themes" :key="item.value" :value="item.value" class="flex-grow-1" :prepend-icon="item.icon">
          {{ item.title }}
        </v-btn>
      </v-btn-toggle>

      <div class="text-label-small text-uppercase docs-overline mt-6">Examples</div>
      <v-switch v-model="showCode" color="primary" label="Show source code by default" density="compact" hide-details inset />
      <v-switch v-model="showDebug" color="primary" label="Open debug panels by default" density="compact" hide-details inset />
      <p class="text-body-small text-medium-emphasis mt-1">Applies to examples rendered after the change.</p>

      <div class="text-label-small text-uppercase docs-overline mt-6">Debug</div>
      <v-switch
        v-model="logToConsole"
        color="primary"
        label="Log debug events to the console"
        density="compact"
        hide-details
        inset
      />

      <v-select
        v-model="uiLocale"
        :items="locales"
        label="DataForms UI language (vue-i18n)"
        prepend-inner-icon="mdi-translate"
        variant="outlined"
        density="comfortable"
        class="mt-4"
        hint="Buttons, “Select All”, file upload texts. Validation messages follow each form's locale prop."
        persistent-hint
      />

      <div class="text-label-small text-uppercase docs-overline mt-6">Mounted forms</div>
      <div v-if="mountedForms.length" class="d-flex flex-wrap ga-1">
        <v-chip v-for="id in mountedForms" :key="id" size="small" label class="docs-mono">#{{ id }}</v-chip>
      </div>
      <p v-else class="text-body-small text-medium-emphasis">No &lt;DataForm&gt; on this page.</p>

      <v-btn class="mt-8" block variant="tonal" prepend-icon="mdi-restore" @click="settings.reset()">
        Reset settings
      </v-btn>
    </div>
  </v-navigation-drawer>
</template>
