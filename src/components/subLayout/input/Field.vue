<script setup lang="ts">
  import type { Column, DataformsPluginOptions, InputConfig, RowTheme } from "@/types";
  import { useConditionals } from "@/composables/useConditionals";
  import { useInputFieldComponents } from "@/composables/useInputFieldComponents";
  import { normalizeString } from "@/utils/normalizeString";

  const dataformsPluginOptions = inject<DataformsPluginOptions>("dataformsPluginOptions");

  const types = useInputFieldComponents();

  interface Props {
    input: InputConfig;
    inputKey: string;
    items?: Column[];
    formId: string;
    theme: RowTheme;
    loading?: boolean;
  }

  const props = withDefaults(defineProps<Props>(), {
    items: () => [],
  });

  const { showOnConditions } = useConditionals(props.formId);

  const fieldReturn = ref<unknown>();

  const hasLabelTitle = computed(() => {
    return props.theme === "Fluid" && label.value;
  });

  const isRequired = computed(() => {
    const validation = props.input?.validation;
    if (!validation || props.input?.readOnly) return false;

    // String rules ("required|email") or object rules ({ required: true }).
    if (typeof validation === "string") return validation.includes("required");

    return Object.entries(validation).some(([rule, value]) => rule.includes("required") && value !== false && value != null);
  });

  const label = computed(() => {
    const decorator = !["Breeze", "Fluid"].includes(props.theme) && isRequired.value ? " *" : "";

    return props.input?.options?.label === false ? false : `${props.input?.options?.label || props.inputKey}${decorator}`;
  });

  const inputLabel = computed(() => {
    let _label = label.value;

    if (props.theme === "Fluid") {
      // Matched like the component lookup below: case-insensitive, textField when unset.
      const type = normalizeString(props.input.type ?? "textField");
      const checkType = ["textfield", "textarea", "checkboxes", "selects", "autocomplete"].includes(type);

      if (checkType) {
        _label = "---";
      }
    }

    if (props.theme === "Breeze") {
      _label = "";
    }

    return _label;
  });

  // The row theme for field types that need it (e.g. CheckBoxes); not passed in `options`, as
  // `theme` would reach the Vuetify component and be read as a Vuetify theme name.
  provide(
    "dataformsRowTheme",
    computed(() => props.theme)
  );

  const textInputComponents = [
    "VTextField",
    "VTextarea",
    "VSelect",
    "VAutocomplete",
    "VCombobox",
    "VFileInput",
    "VNumberInput",
    "VDateInput",
  ];
  const selectionComponents = ["VCheckbox", "VRadioGroup", "VSwitch"];

  // The look of a theme, given as Vuetify defaults rather than props: props set in
  // `input.options` still win, and the host app's other defaults still apply.
  const themeDefaults = computed(() => {
    let textInput: Record<string, unknown> | undefined;
    let selection: Record<string, unknown> | undefined;

    if (props.theme === "Fluid") {
      textInput = { variant: "outlined", density: "compact", singleLine: true };
      selection = { density: "compact" };
    } else if (props.theme === "Breeze") {
      textInput = { variant: "outlined" };
    }

    if (!textInput) return;

    return {
      ...Object.fromEntries(textInputComponents.map((name) => [name, textInput])),
      ...(selection ? Object.fromEntries(selectionComponents.map((name) => [name, selection])) : {}),
    };
  });

  const inputTypeComponent = computed(() => {
    const selectedInputType = Object.entries(types).find(([key]) => {
      return normalizeString(key) === normalizeString(props.input?.type ?? "textField");
    });

    if (!selectedInputType) return null;

    return {
      key: selectedInputType?.[0],
      component: selectedInputType?.[1],
    };
  });
</script>

<template>
  <v-row
    v-if="showOnConditions(input.conditionals)"
    class="input-field-row"
    :class="{
      'd-none': input?.visible === false,
    }"
  >
    <v-col v-if="hasLabelTitle" style="max-width: 165px">
      <v-label :style="theme === 'Fluid' ? 'font-size: 0.8125rem;font-weight: 500;text-wrap: wrap' : 'text-wrap: wrap'">
        {{ label }}
      </v-label>
    </v-col>
    <v-col class="align-start input-field">
      <div v-if="theme === 'Fluid'" style="min-width: 10px">
        <span v-if="isRequired" class="text-error">*</span>
      </div>

      <div class="flex-grow-1" style="max-width: 100%; width: 100%">
        <label v-if="theme === 'Breeze'" class="text-uppercase">
          {{ label }}
          <span v-if="isRequired" class="text-error">*</span>
        </label>

        <div v-if="input.readOnly" class="d-flex align-center mb-4">
          <v-icon v-if="input.options?.prependIcon" class="me-4">
            {{ input.options?.prependIcon }}
          </v-icon>
          <v-card class="w-100" min-height="59" variant="tonal">
            <v-card-text class="py-2">
              <div>
                <small>{{ input?.options?.label || inputKey }}</small>
                <p>{{ fieldReturn ?? "-" }}</p>
              </div>
            </v-card-text>
          </v-card>
        </div>
        <v-defaults-provider v-if="inputTypeComponent" :defaults="themeDefaults" :disabled="!themeDefaults">
          <component
            :is="inputTypeComponent.component"
            v-show="!input.readOnly"
            v-model:return="fieldReturn"
            autocomplete="off"
            :class="`dataforms-field dataforms-${inputTypeComponent.key}--${formId}_${inputKey} dataforms-${inputTypeComponent.key}--${formId} dataforms-${inputTypeComponent.key}--${inputKey}`"
            :disabled="loading"
            :events="input.events"
            :form-id="formId"
            :input="input"
            :input-key="inputKey"
            :loading-indicator="loading"
            :name="`${formId}_${inputKey}`"
            :options="{
              ...input.options,
              label: inputLabel,
            }"
          >
            <template
              v-for="(inputSlot, inputSlotKey) in input.itemSlots"
              :key="inputSlotKey"
              #[inputSlot.template]="slotProps"
            >
              <slot :name="inputSlot.template" v-bind="slotProps" />
            </template>
            <!-- Vuetify 3 has no `append-outer` slot: appendOuter renders after the tooltip / appendInner in `append`. -->
            <template v-if="input.tooltip || input.appendInner || input.appendOuter" #append>
              <div v-if="input.tooltip" class="text-center d-flex align-center justify-space-around" style="cursor: pointer">
                <v-tooltip v-bind="input.tooltip">
                  <template #activator="{ props: tooltipProps }">
                    <div v-bind="tooltipProps">
                      <v-icon color="primary" :icon="dataformsPluginOptions?.icons.information" />
                    </div>
                  </template>
                </v-tooltip>
              </div>
              <div
                v-else-if="input.appendInner"
                class="text-center d-flex align-center justify-space-around"
                style="cursor: pointer"
              >
                <component
                  :is="input.appendInner.component"
                  v-bind="input.appendInner.options"
                  @click="input.appendInner.onClick"
                >
                  {{ input.appendInner.text }}
                </component>
              </div>
              <div v-if="input.appendOuter" class="text-center d-flex align-center justify-space-around">
                <component :is="input.appendOuter.component" v-bind="input.appendOuter.options">
                  {{ input.appendOuter.text }}
                </component>
              </div>
            </template>
          </component>
        </v-defaults-provider>
        <div v-else>
          Cannot find component type: <b>{{ input?.type ?? "textField" }}</b>
        </div>
      </div>
    </v-col>
  </v-row>
</template>
