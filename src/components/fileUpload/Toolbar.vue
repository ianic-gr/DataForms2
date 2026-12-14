<script setup lang="ts">
  import { computed, ref } from "vue";
  import type { DataformsPluginOptions, FileUploadToolbarProps, GalleryFile, UploadedFile } from "@/types";

  const dataformsPluginOptions = inject<DataformsPluginOptions>("dataformsPluginOptions");

  const props = defineProps<FileUploadToolbarProps>();

  const emit = defineEmits<{ deleteFiles: [files: GalleryFile[]] }>();

  const uploadedFiles = defineModel<UploadedFile[]>("uploadedFiles", {
    required: true,
  });

  const loading = ref(false);
  const selectAllStatus = ref(false);
  const selected = ref<GalleryFile[]>([]);

  const imageList = computed(() => {
    return [...props.previewFiles, ...uploadedFiles.value];
  });

  const selectAll = computed({
    get: () => {
      return imageList.value && imageList.value.length && selected.value.length === imageList.value.length;
    },
    set: (v) => {
      selectAllStatus.value = Boolean(v);
      selected.value = v ? [...imageList.value] : [];
    },
  });

  const deleteRows = async () => {
    loading.value = true;

    try {
      uploadedFiles.value = uploadedFiles.value.filter((item) => {
        return !selected.value.map((s) => s.id).includes(item.id);
      });

      emit("deleteFiles", selected.value);

      selected.value = [];
      selectAllStatus.value = false;
    } catch (error) {
      console.error(error);
    }

    loading.value = false;
  };
</script>

<template>
  <v-card class="mb-4">
    <v-toolbar :color="errors ? 'error' : ''" rounded density="compact">
      <v-checkbox v-model="selectAll" class="ms-1" hide-details :indeterminate="Boolean(!selectAll && selected.length)" />

      <v-toolbar-title v-if="selected.length">
        {{ selected.length }}
        {{
          selected.length === 1 ? $t("$dataforms.fileUpload.selected.singular") : $t("$dataforms.fileUpload.selected.plural")
        }}
      </v-toolbar-title>

      <v-toolbar-title v-else-if="errors">
        {{ errors }}
      </v-toolbar-title>

      <v-toolbar-title v-else-if="uploadedFiles.length">
        {{ $t("$dataforms.fileUpload.readyToUpload") }} {{ uploadedFiles.length }}
      </v-toolbar-title>

      <v-spacer />

      <v-tooltip :text="$t('$dataforms.fileUpload.removeSelectedFiles')" location="top">
        <template #activator="{ props: tooltipProps }">
          <v-btn v-if="selected.length" :loading="loading" icon v-bind="tooltipProps" @click="deleteRows">
            <v-icon :icon="dataformsPluginOptions?.icons.fileUpload.delete" />
          </v-btn>
        </template>
      </v-tooltip>

      <slot name="upload" />
    </v-toolbar>
    <FileUploadGallery v-model:selected="selected" :images="previewFiles" :uploaded-files="uploadedFiles" />
  </v-card>
</template>
