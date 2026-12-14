<script setup lang="ts">
  import type { PropType } from "vue";
  import type { Column, DataformsPluginOptions, InputConfig, RowTheme } from "@/types";
  import { useConditionals } from "@/composables/useConditionals";
  import { useInputFieldComponents } from "@/composables/useInputFieldComponents";
  import { normalizeString } from "@/utils/normalizeString";

  const dataformsPluginOptions = inject<DataformsPluginOptions>("dataformsPluginOptions");

  const types = useInputFieldComponents();

  const props = defineProps({
    input: {
      type: Object as PropType<InputConfig>,
      required: true,
    },
    inputKey: {
      type: String,
      required: true,
    },
    items: {
      type: Array as PropType<Column[]>,
      default: () => [],
    },
    formId: {
      type: String,
      required: true,
    },
    theme: {
      type: String as PropType<RowTheme>,
      required: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  const { showOnConditions } = useConditionals(props.formId);

  const fieldReturn = ref<unknown>();

  const hasLabelTitle = computed(() => {
    return props.theme === "Fluid" && label.value;
  });

  const isRequired = computed(() => {
    const validation = props.input?.validation;

    return typeof validation === "string" && validation?.includes("required") && !props.input?.readOnly;
  });

  const label = computed(() => {
    const decorator = !["Breeze", "Fluid"].includes(props.theme) && isRequired.value ? " *" : "";

    return props.input?.options?.label !== false ? `${props.input?.options?.label || props.inputKey}${decorator}` : false;
  });

  const inputLabel = computed(() => {
    let _label = label.value;

    if (props.theme === "Fluid") {
      const checkType =
        typeof props.input.type === "undefined" ||
        props.input.type === "textField" ||
        props.input.type === "textArea" ||
        props.input.type === "checkBoxes" ||
        props.input.type === "selects" ||
        props.input.type === "selectsAutocomplete";

      if (checkType) {
        _label = "---";
      }
    }

    if (props.theme === "Breeze") {
      _label = "";
    }

    return _label;
  });

  const themeOptions = computed(() => {
    let variant = "filled";
    let density = "default";
    let singleLine = false;

    const color = props.input.type && props.input.type.toLowerCase() === "fileupload" ? "" : "primary";

    if (props.theme === "Fluid" || props.theme === "Breeze") {
      variant = "outlined";
    }

    if (props.theme === "Fluid") {
      density = "compact";
      singleLine = true;
    }

    return {
      variant,
      density,
      singleLine,
      color,
      theme: props.theme,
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
    :class="{
      'd-none': input?.visible === false,
    }"
    class="input-field-row"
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
          <v-card class="w-100" variant="tonal" min-height="59">
            <v-card-text class="py-2">
              <div>
                <small>{{ input?.options?.label || inputKey }}</small>
                <p>{{ fieldReturn ?? "-" }}</p>
              </div>
            </v-card-text>
          </v-card>
        </div>
        <component
          :is="inputTypeComponent.component"
          v-if="inputTypeComponent"
          v-show="!input.readOnly"
          v-model:return="fieldReturn"
          :class="`dataforms-field dataforms-${inputTypeComponent.key}--${formId}_${inputKey} dataforms-${inputTypeComponent.key}--${formId} dataforms-${inputTypeComponent.key}--${inputKey}`"
          :input="input"
          :form-id="formId"
          :input-key="inputKey"
          :name="`${formId}_${inputKey}`"
          autocomplete="off"
          :options="{
            ...themeOptions,
            ...input.options,
            label: inputLabel,
          }"
          :events="input.events"
          :disabled="loading"
          :loading-indicator="loading"
        >
          <template
            v-for="(inputSlot, inputSlotKey) in input.itemSlots"
            :key="inputSlotKey"
            #[inputSlot.template]="slotProps"
          >
            <slot :name="inputSlot.template" v-bind="slotProps" />
          </template>
          <template v-if="input.tooltip" #append>
            <div class="text-center d-flex align-center justify-space-around" style="cursor: pointer">
              <v-tooltip v-bind="input.tooltip">
                <template #activator="{ props }">
                  <div v-bind="props">
                    <v-icon color="primary" :icon="dataformsPluginOptions?.icons.information" />
                  </div>
                </template>
              </v-tooltip>
            </div>
          </template>
          <template v-else-if="input.appendInner" #append>
            <div class="text-center d-flex align-center justify-space-around" style="cursor: pointer">
              <component
                :is="input.appendInner.component"
                v-bind="input.appendInner.options"
                @click="input.appendInner.onClick"
              >
                {{ input.appendInner.text }}
              </component>
            </div>
          </template>
          <template v-if="input.appendOuter" #append-outer>
            <div class="text-center d-flex align-center justify-space-around" style="cursor: pointer" />
            <component :is="input.appendOuter.component" v-bind="input.appendOuter.options">
              {{ input.appendOuter.text }}
            </component>
          </template>
        </component>
        <div v-else>
          Cannot find component type: <b>{{ input?.type ?? "textField" }}</b>
        </div>
      </div>
    </v-col>
  </v-row>
</template>
