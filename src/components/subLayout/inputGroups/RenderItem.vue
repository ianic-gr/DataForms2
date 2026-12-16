<script setup lang="ts">
import { useSlotsPrepare } from "@/composables/useSlotsPrepare";
import type { AnyRecord, InputGroup, RowTheme, SubLayoutItem } from "@/types";

const { slots } = useSlotsPrepare();

interface Props {
  item: SubLayoutItem | InputGroup;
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
  <div class="dataforms-renderItem">
    <SubLayoutInput v-if="item.input?.length" :items="item.input" :form-id="id" :loading="loading" :theme="theme">
      <template v-for="inputSlot in slots(item.input)" #[inputSlot.template]="slotProps">
        <slot :name="inputSlot.template" v-bind="slotProps" :active="leaf === tabKey" />
      </template>
    </SubLayoutInput>

    <component
      :is="item.dynamic.component"
      v-if="item.dynamic?.component"
      v-bind="{ ...props, ...item.dynamic }"
      :active="leaf === tabKey"
    />
  </div>
</template>
