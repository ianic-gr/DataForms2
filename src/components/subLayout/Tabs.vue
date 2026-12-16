<script setup lang="ts">
  import defu from "defu";
  import { useLeafValidation } from "@/composables/useLeafValidation";
  import { useSlotsPrepare } from "@/composables/useSlotsPrepare";
  import type { RowTheme, TabsOptions, SubLayoutItem } from "@/types";

  interface Props {
    items?: SubLayoutItem[];
    options?: TabsOptions;
    id: string;
    loading?: boolean;
    theme?: RowTheme;
  }

  const props = withDefaults(defineProps<Props>(), {
    items: () => [],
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

  // Vertical unless `horizontal: true` (the documented default of TabsOptions).
  const isVertical = computed(() => !tabsOptions.value.horizontal);

  onMounted(() => {
    document.addEventListener("dataFormSubmitFailed", (e) => handleLeafError(e.detail.formID));
  });
</script>

<template>
  <v-card class="sublayout-tabs">
    <v-toolbar
      v-if="tabsOptions.header"
      v-bind="{ ...(tabsOptions.toolbar || {}) }"
      :color="tabsOptions.color || 'primary'"
      flat
      theme="dark"
    >
      <v-toolbar-title>{{ tabsOptions.header }}</v-toolbar-title>
    </v-toolbar>
    <div :class="{ 'd-flex': isVertical }">
      <v-tabs
        v-model="leaf"
        :direction="isVertical ? 'vertical' : 'horizontal'"
        :slider-color="tabsOptions.color || 'primary'"
      >
        <v-tab v-for="(item, i) in items" :key="i">
          {{ item.title }}
        </v-tab>
      </v-tabs>

      <v-card-text class="pa-0" :class="{ 'flex-grow-1': isVertical }" style="min-width: 0">
        <v-tabs-window v-model="leaf">
          <v-tabs-window-item v-for="(item, i) in items" :key="`tabitem_${i}`" eager>
            <v-card class="sublayout-tabs__tab-card" flat>
              <v-card-text>
                <SubLayoutInputGroups v-bind="{ ...props }" :item="item" :leaf="leaf" :tab-key="i">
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
    </div>
  </v-card>
</template>
