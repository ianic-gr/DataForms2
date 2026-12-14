<script setup lang="ts">
import defu from "defu";
import { useLeafValidation } from "@/composables/useLeafValidation";
import { useSlotsPrepare } from "@/composables/useSlotsPrepare";
import type { PropType } from "vue";
import type { TabsOptions, SubLayoutItem } from "@/types";

const props = defineProps({
  items: {
    type: Array as PropType<SubLayoutItem[]>,
    default: () => [],
  },
  options: {
    type: Object as PropType<TabsOptions>,
    default: () => {},
  },
  id: {
    type: String,
    required: true,
  },
});

const { leaf, handleLeafError } = useLeafValidation(props);
const { getApiSlots } = useSlotsPrepare();

const tabsOptions = computed(() => {
  return defu(
    {
      header: null,
    } as TabsOptions,
    props.options
  );
});

onMounted(() => {
  document.addEventListener("dataFormSubmitFailed", (e) =>
    handleLeafError(e.detail.formID)
  );
});
</script>

<template>
  <v-card class="sublayout-tabs">
    <v-toolbar
      v-if="tabsOptions.header"
      v-bind="{ ...(tabsOptions.toolbar || {}) }"
      :color="tabsOptions.color || 'primary'"
      flat
      dark
    >
      <v-toolbar-title>{{ tabsOptions.header }}</v-toolbar-title>
    </v-toolbar>
    <v-tabs
      v-model="leaf"
      :slider-color="tabsOptions.color || 'primary'"
      :vertical="!tabsOptions.horizontal"
    >
      <v-tab v-for="(item, i) in items" :key="i">
        {{ item.title }}
      </v-tab>
    </v-tabs>

    <v-card-text class="pa-0">
      <v-tabs-window v-model="leaf">
        <v-tabs-window-item v-for="(item, i) in items" :key="`tabitem_${i}`" eager>
          <v-card class="sublayout-tabs__tab-card" flat>
            <v-card-text>
              <SubLayoutInputGroups
                v-bind="{ ...props }"
                :item="item"
                :leaf="leaf"
                :tab-key="i"
              >
                <template
                  v-for="(inputSlot, inputSlotKey) in getApiSlots(item)"
                  :key="inputSlotKey"
                  #[inputSlot.template]="slotProps"
                >
                  <slot :name="inputSlot.template" v-bind="slotProps" />
                </template>
              </SubLayoutInputGroups>
            </v-card-text>
          </v-card>
        </v-tabs-window-item>
      </v-tabs-window>
    </v-card-text>
  </v-card>
</template>
