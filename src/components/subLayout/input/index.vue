<script setup lang="ts">
import type { Column, RowTheme } from "@/types";
import { columnFields } from "@/utils/columnFields";

const cols = ref<Column[] | null>(null);

interface Props {
  items?: Column[];
  formId: string;
  theme?: RowTheme;
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  theme: "Plain",
});

//Manipulates the column attributes (for now apply the underscore rules (_responsive))
const parsedCol = columnFields;

onMounted(() => {
  cols.value = props.items;
});
</script>

<template>
  <v-row class="dataforms-input">
    <v-col
      v-for="(col, x) in items"
      v-bind="{ ...(col._responsive || {}) }"
      :key="x"
      cols="12"
      class="dataforms-input__col"
    >
      <div v-for="(input, inputKey) in parsedCol(col)" :key="inputKey">
        <!-- Component changes when currentTab changes -->

        <SubLayoutInputField
          :input="input"
          :input-key="inputKey"
          :form-id="formId"
          :loading="loading"
          :theme="theme"
        >
          <template
            v-for="(inputSlot, inputSlotKey) in input.itemSlots"
            :key="inputSlotKey"
            #[inputSlot.template]="slotProps"
          >
            <slot :name="inputSlot.template" v-bind="slotProps" />
          </template>
        </SubLayoutInputField>
      </div>
    </v-col>
  </v-row>
</template>
