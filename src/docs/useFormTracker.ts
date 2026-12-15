/**
 * Docs-only debugging helper.
 *
 * Tracks the <DataForm>s rendered inside the calling component (e.g. one example card) without touching
 * the library: `addForm` runs inside DataForm's `onMounted`, so while the store action runs
 * `getCurrentInstance()` is that DataForm. Walking up its parents tells whether it belongs to us, and its
 * `exposed` object gives the public methods (submit, validateOnly, setLoading, changeLeaf).
 */
import { getCurrentInstance, onBeforeUnmount, onMounted, ref, shallowRef, watch, type ComponentInternalInstance } from "vue";
import { useDataformsStore } from "@/stores/dataFormsStore";
import { useDocsSettingsStore } from "@/stores/docsSettingsStore";
import { prettyJson } from "@/docs/utils";
import type { AddFormPayload, DataFormEventDetail, DataFormExposed } from "@/types";

export interface TrackedForm {
  id: string;
  exposed: DataFormExposed | null;
}

export type DebugLogLevel = "info" | "success" | "error" | "change";

export interface DebugLogEntry {
  id: number;
  time: string;
  formId: string;
  level: DebugLogLevel;
  message: string;
  payload?: string;
}

let logSequence = 0;

const isDescendant = (child: ComponentInternalInstance | null, ancestor: ComponentInternalInstance | null) => {
  let current = child;
  while (current) {
    if (current === ancestor) return true;
    current = current.parent;
  }
  return false;
};

export function useFormTracker() {
  const owner = getCurrentInstance();
  const store = useDataformsStore();
  const settings = useDocsSettingsStore();

  const forms = shallowRef<TrackedForm[]>([]);
  const log = ref<DebugLogEntry[]>([]);

  const addLog = (formId: string, level: DebugLogLevel, message: string, payload?: unknown) => {
    const entry: DebugLogEntry = {
      id: ++logSequence,
      time: new Date().toLocaleTimeString(undefined, { hour12: false }),
      formId,
      level,
      message,
      payload: payload === undefined ? undefined : prettyJson(payload),
    };

    log.value = [entry, ...log.value].slice(0, 200);

    if (settings.logToConsole) {
      console.log(`[DataForms debug] #${formId} ${message}`, payload ?? "");
    }
  };

  const clearLog = () => {
    log.value = [];
  };

  const unsubscribe = store.$onAction(({ name, args }) => {
    if (name === "addForm") {
      const instance = getCurrentInstance();
      if (!isDescendant(instance, owner)) return;

      const { form_id } = args[0] as AddFormPayload;
      if (forms.value.some((form) => form.id === form_id)) return;

      forms.value = [...forms.value, { id: form_id, exposed: (instance?.exposed as DataFormExposed) ?? null }];
      addLog(form_id, "info", "Form mounted");
    }

    if (name === "removeForm") {
      const formId = args[0] as string;
      if (!forms.value.some((form) => form.id === formId)) return;

      forms.value = forms.value.filter((form) => form.id !== formId);
      addLog(formId, "info", "Form unmounted");
    }
  });

  // Field changes: diff every tracked form's values.
  const snapshots = new Map<string, Record<string, string>>();

  watch(
    () => forms.value.map((form) => store.getCurrentForm(form.id)?.fields),
    () => {
      for (const form of forms.value) {
        const fields = store.getCurrentForm(form.id)?.fields;
        if (!fields) continue;

        const current = Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, prettyJson(value, 0)]));
        const previous = snapshots.get(form.id);

        if (previous) {
          for (const [key, value] of Object.entries(current)) {
            if (previous[key] !== undefined && previous[key] !== value) {
              addLog(form.id, "change", `${key} changed`, fields[key]);
            }
          }
        }

        snapshots.set(form.id, current);
      }
    },
    { deep: true }
  );

  // The form dispatches these on `document` with its id.
  const onDocumentEvent = (event: Event) => {
    const { formID } = (event as CustomEvent<DataFormEventDetail>).detail ?? {};
    if (!formID || !forms.value.some((form) => form.id === formID)) return;

    if (event.type === "dataFormSubmitSuccess") {
      addLog(formID, "success", "Submit succeeded", store.getCurrentForm(formID)?.fields);
    } else {
      addLog(formID, "error", "Validation failed", store.getCurrentForm(formID)?.errors);
    }
  };

  onMounted(() => {
    document.addEventListener("dataFormSubmitSuccess", onDocumentEvent);
    document.addEventListener("dataFormSubmitFailed", onDocumentEvent);
  });

  onBeforeUnmount(() => {
    unsubscribe();
    document.removeEventListener("dataFormSubmitSuccess", onDocumentEvent);
    document.removeEventListener("dataFormSubmitFailed", onDocumentEvent);
  });

  return { forms, log, addLog, clearLog, store };
}
