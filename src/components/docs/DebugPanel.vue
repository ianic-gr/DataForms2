<script setup lang="ts">
  import { prettyJson } from "@/docs/utils";
  import type { DebugLogEntry, DebugLogLevel, TrackedForm } from "@/docs/useFormTracker";
  import type { DataformsStore } from "@/stores/dataFormsStore";

  interface Props {
    forms: TrackedForm[];
    log: DebugLogEntry[];
    store: DataformsStore;
  }

  const props = defineProps<Props>();
  const emit = defineEmits<{
    clearLog: [];
    action: [formId: string, message: string, payload?: unknown];
  }>();

  const tab = ref<"values" | "errors" | "inputs" | "log">("values");
  const selectedId = ref<string>();
  const loading = ref(false);

  watch(
    () => props.forms.map((form) => form.id),
    (ids) => {
      if (!selectedId.value || !ids.includes(selectedId.value)) selectedId.value = ids[0];
    },
    { immediate: true }
  );

  const selected = computed(() => props.forms.find((form) => form.id === selectedId.value));
  const state = computed(() => (selectedId.value ? props.store.getCurrentForm(selectedId.value) : undefined));

  const errorEntries = computed(() =>
    Object.entries(state.value?.errors ?? {}).filter(([, value]) => value !== undefined && value !== "")
  );

  const inputs = computed(() =>
    Object.entries(state.value?.inputs ?? {}).map(([name, input]) => ({
      name,
      type: input.type ?? "textField",
      label: typeof input.options?.label === "string" ? input.options.label : "",
      validation: typeof input.validation === "string" ? input.validation : input.validation ? prettyJson(input.validation, 0) : "",
      readOnly: !!input.readOnly,
      conditionals: !!input.conditionals?.length,
    }))
  );

  const visibleLog = computed(() => props.log.filter((entry) => entry.formId === selectedId.value));

  const levelColor: Record<DebugLogLevel, string> = {
    info: "info",
    success: "success",
    error: "error",
    change: "secondary",
  };

  const run = async (name: "validate" | "submit" | "force" | "loading") => {
    const exposed = selected.value?.exposed;
    const id = selectedId.value;
    if (!exposed || !id) return;

    if (name === "validate") {
      const valid = await exposed.validateOnly();
      emit("action", id, `validateOnly() → ${valid}`);
    } else if (name === "submit") {
      const valid = await exposed.submit();
      emit("action", id, `submit() → ${valid}`);
    } else if (name === "force") {
      await exposed.submit(false, true);
      emit("action", id, "submit(false, true) – validation skipped");
    } else {
      loading.value = !loading.value;
      exposed.setLoading(loading.value);
      emit("action", id, `setLoading(${loading.value})`);
    }
  };
</script>

<template>
  <div class="docs-debug">
    <div v-if="!forms.length" class="pa-4 text-body-medium text-medium-emphasis">
      <v-icon icon="mdi-timer-sand" size="16" class="me-1" />
      Waiting for a &lt;DataForm&gt; to mount…
    </div>

    <template v-else>
      <div class="d-flex flex-wrap align-center ga-2 px-3 py-2">
        <v-icon icon="mdi-bug-outline" size="18" color="primary" />

        <v-select
          v-if="forms.length > 1"
          v-model="selectedId"
          :items="forms.map((form) => form.id)"
          density="compact"
          variant="outlined"
          hide-details
          max-width="220"
          prefix="#"
        />
        <code v-else class="docs-mono">#{{ selectedId }}</code>

        <v-chip
          size="x-small"
          label
          :color="state?.valid ? 'success' : 'grey'"
          :prepend-icon="state?.valid ? 'mdi-check' : 'mdi-minus'"
          title="Set on submit: true after a successful submit"
        >
          valid: {{ state?.valid ?? false }}
        </v-chip>
        <v-chip size="x-small" label :color="state?.unsaved ? 'warning' : 'grey'">
          unsaved: {{ state?.unsaved ?? false }}
        </v-chip>
        <v-chip size="x-small" label :color="errorEntries.length ? 'error' : 'grey'">
          errors: {{ errorEntries.length }}
        </v-chip>
        <v-chip v-if="state?.locale" size="x-small" label>locale: {{ state.locale }}</v-chip>

        <v-spacer />

        <v-btn-group density="compact" variant="tonal" divided rounded="lg">
          <v-btn size="small" prepend-icon="mdi-check-decagram-outline" @click="run('validate')">Validate</v-btn>
          <v-btn size="small" prepend-icon="mdi-send-outline" @click="run('submit')">Submit</v-btn>
          <v-btn size="small" prepend-icon="mdi-debug-step-over" title="submit(false, true): skip validation" @click="run('force')">
            Force
          </v-btn>
          <v-btn size="small" :prepend-icon="loading ? 'mdi-loading mdi-spin' : 'mdi-timer-sand'" @click="run('loading')">
            Loading
          </v-btn>
        </v-btn-group>
      </div>

      <v-divider />

      <v-tabs v-model="tab" density="compact" color="primary">
        <v-tab value="values" prepend-icon="mdi-code-json">Values</v-tab>
        <v-tab value="errors" prepend-icon="mdi-alert-circle-outline">
          Errors
          <v-badge v-if="errorEntries.length" :content="errorEntries.length" color="error" inline />
        </v-tab>
        <v-tab value="inputs" prepend-icon="mdi-form-textbox">Inputs</v-tab>
        <v-tab value="log" prepend-icon="mdi-format-list-bulleted">
          Events
          <v-badge v-if="visibleLog.length" :content="visibleLog.length" color="primary" inline />
        </v-tab>
      </v-tabs>

      <v-divider />

      <v-tabs-window v-model="tab">
        <v-tabs-window-item value="values">
          <DocsCode :code="prettyJson(state?.fields ?? {})" lang="json" flat max-height="320" />
        </v-tabs-window-item>

        <v-tabs-window-item value="errors">
          <div v-if="!errorEntries.length" class="pa-4 text-body-medium text-medium-emphasis">
            No errors. Click <strong>Validate</strong> or submit the form.
          </div>
          <div v-else class="px-4 pt-2 text-body-small text-medium-emphasis">
            From the last submit or validation (the store updates them on submit).
          </div>
          <v-list v-if="errorEntries.length" density="compact" class="py-0">
            <v-list-item v-for="[field, message] in errorEntries" :key="field" prepend-icon="mdi-alert-circle-outline">
              <v-list-item-title class="docs-mono text-body-medium">{{ field }}</v-list-item-title>
              <v-list-item-subtitle class="text-error">
                {{ Array.isArray(message) ? message.join(", ") : message }}
              </v-list-item-subtitle>
            </v-list-item>
          </v-list>
        </v-tabs-window-item>

        <v-tabs-window-item value="inputs">
          <v-table density="compact" class="text-body-medium">
            <thead>
              <tr>
                <th>Field</th>
                <th>Type</th>
                <th>Label</th>
                <th>Validation</th>
                <th>Flags</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="input in inputs" :key="input.name">
                <td class="docs-mono">{{ input.name }}</td>
                <td><code>{{ input.type }}</code></td>
                <td>{{ input.label }}</td>
                <td class="docs-mono text-body-small">{{ input.validation }}</td>
                <td>
                  <v-chip v-if="input.readOnly" size="x-small" label class="me-1">readOnly</v-chip>
                  <v-chip v-if="input.conditionals" size="x-small" label>conditionals</v-chip>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-tabs-window-item>

        <v-tabs-window-item value="log">
          <div class="d-flex align-center px-3 py-1">
            <span class="text-body-small text-medium-emphasis">Newest first. Type in the form to see changes.</span>
            <v-spacer />
            <v-btn size="x-small" variant="text" prepend-icon="mdi-delete-sweep-outline" @click="emit('clearLog')">
              Clear
            </v-btn>
          </div>
          <div class="docs-debug__log">
            <div v-if="!visibleLog.length" class="px-4 pb-4 text-body-medium text-medium-emphasis">No events yet.</div>
            <details v-for="entry in visibleLog" :key="entry.id" class="docs-debug__entry">
              <summary class="d-flex align-center ga-2 px-3 py-1">
                <span class="text-body-small text-medium-emphasis docs-mono">{{ entry.time }}</span>
                <v-chip :color="levelColor[entry.level]" size="x-small" label>{{ entry.level }}</v-chip>
                <span class="text-body-medium">{{ entry.message }}</span>
              </summary>
              <DocsCode v-if="entry.payload" :code="entry.payload" lang="json" flat max-height="240" />
            </details>
          </div>
        </v-tabs-window-item>
      </v-tabs-window>
    </template>
  </div>
</template>
