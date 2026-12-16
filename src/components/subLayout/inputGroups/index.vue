<script setup lang="ts">
import { useSlotsPrepare } from "@/composables/useSlotsPrepare";
import type { AnyRecord, RowTheme, SubLayoutItem } from "@/types";

const { slots } = useSlotsPrepare();

interface Props {
  item: SubLayoutItem;
  options?: AnyRecord;
  id: string;
  leaf: number;
  tabKey: number;
  loading?: boolean;
  theme?: RowTheme;
}

const props = defineProps<Props>();
</script>

<template>
  <div class="dataforms-inputGroups">
    <SubLayoutInputGroupsRenderItem v-bind="{ ...props }">
      <template v-for="inputSlot in slots(item.input)" #[inputSlot.template]="slotProps">
        <slot :name="inputSlot.template" v-bind="slotProps" :active="leaf === tabKey" />
      </template>
    </SubLayoutInputGroupsRenderItem>

    <v-card
      v-for="(inputGroup, i) in item.inputGroups"
      v-bind="{ ...inputGroup.options }"
      :key="i"
      class="inputGroup-card mt-4"
    >
      <v-card-title>
        {{ inputGroup.title }}
      </v-card-title>
      <v-card-text>
        <SubLayoutInputGroupsRenderItem v-bind="{ ...props, item: inputGroup }">
          <template
            v-for="inputSlot in slots(inputGroup.input)"
            #[inputSlot.template]="slotProps"
          >
            <slot
              :name="inputSlot.template"
              v-bind="slotProps"
              :active="leaf === tabKey"
            />
          </template>
        </SubLayoutInputGroupsRenderItem>
      </v-card-text>
    </v-card>
  </div>
</template>
