<script setup lang="ts">
  import type { FilePreview, FormApi } from "@/types";

  interface GalleryDto {
    photos: File[];
  }

  // Files that are already uploaded (e.g. loaded from your API)
  const uploaded = ref<FilePreview[]>([
    { id: 1, file: "https://picsum.photos/id/1025/600/400" },
    { id: 2, file: "https://picsum.photos/id/1062/600/400" },
  ]);

  // A computed api, so the gallery follows `uploaded`
  const api = computed(
    (): FormApi<GalleryDto> => ({
      rows: [
        {
          input: [
            {
              photos: {
                type: "fileUpload",
                options: {
                  label: "Photos",
                  multiple: true,
                  filterByType: "image/*",
                  maxFileSize: 500 * 1024, // bytes
                },
                preview: uploaded.value,
                onDelete: (file) => {
                  uploaded.value = uploaded.value.filter((item) => item.id !== file.id);
                },
                validation: { mimes: ["image/*"] },
              },
            },
          ],
        },
      ],
      submit: {
        options: { text: "Save", color: "primary", prependIcon: "mdi-content-save" },
        click: (formData) => console.log(formData),
      },
    })
  );
</script>

<template>
  <DataForm id="file-upload-gallery-example" :api="api" />
</template>
