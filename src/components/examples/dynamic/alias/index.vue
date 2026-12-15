<script setup lang="ts">
import type { AliasInputProps, AliasLanguages, AliasTranslations, DataformsPluginOptions } from "@/types";
import fillAttributes from "@/utils/fillAttributes";
import fillEmptyAttributes from "@/utils/fillEmptyAttributes";
import { computed, ref } from "vue";

const dataformsPluginOptions = inject<DataformsPluginOptions>("dataformsPluginOptions");

defineProps<AliasInputProps>();

const alias = defineModel<AliasTranslations>({ required: true });

const dialog = ref<boolean>(false);

const currentLanguageKey = computed<AliasLanguages>(() => {
  return "en" as AliasLanguages;
});

const clearAlias = () => {
  alias.value = fillAttributes(alias.value, "");
};

const onBlur = () => {
  alias.value = fillEmptyAttributes(alias.value, alias.value[currentLanguageKey.value]);
};
</script>

<template>
  <div>
    <ExamplesDynamicAliasTranslationsDialog v-model="dialog" v-model:alias="alias" />
    <v-text-field
      v-if="Object.hasOwn(alias, currentLanguageKey)"
      v-model="alias[currentLanguageKey]"
      label="Title"
      :append-inner-icon="dataformsPluginOptions?.icons.alias.translate"
      v-bind="{ ...$attrs, ...fieldProps }"
      clearable
      @click:append-inner="dialog = true"
      @click:clear="clearAlias"
      @blur="onBlur"
    />
  </div>
</template>
