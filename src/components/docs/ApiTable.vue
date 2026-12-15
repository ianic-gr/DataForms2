<script setup lang="ts">
  import { inlineMarkdown } from "@/docs/utils";

  export interface DocsApiRow {
    name: string;
    type?: string;
    default?: string;
    /** Supports `code`, **bold** and [links](url). */
    description: string;
  }

  interface Props {
    rows: DocsApiRow[];
    /** Header of the first column. */
    nameHeader?: string;
    typeHeader?: string;
    /** Hide the "Default" column. */
    noDefault?: boolean;
    /** Hide the "Type" column. */
    noType?: boolean;
  }

  withDefaults(defineProps<Props>(), {
    nameHeader: "Name",
    typeHeader: "Type",
    noDefault: false,
    noType: false,
  });
</script>

<template>
  <v-card class="docs-api-table my-4" variant="outlined" rounded="lg">
    <v-table density="comfortable">
      <thead>
        <tr>
          <th class="font-weight-bold">{{ nameHeader }}</th>
          <th v-if="!noType" class="font-weight-bold">{{ typeHeader }}</th>
          <th v-if="!noDefault" class="font-weight-bold">Default</th>
          <th class="font-weight-bold">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.name">
          <td class="docs-api-table__name text-no-wrap">{{ row.name }}</td>
          <td v-if="!noType">
            <code v-if="row.type" class="docs-api-table__type">{{ row.type }}</code>
          </td>
          <td v-if="!noDefault">
            <code v-if="row.default">{{ row.default }}</code>
            <span v-else class="text-medium-emphasis">–</span>
          </td>
          <!-- eslint-disable-next-line vue/no-v-html -->
          <td class="docs-prose py-3" v-html="inlineMarkdown(row.description)" />
        </tr>
      </tbody>
    </v-table>
  </v-card>
</template>
