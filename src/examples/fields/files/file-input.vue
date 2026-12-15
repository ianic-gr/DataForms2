<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface AttachmentsDto {
    photos: File[];
    cv: File | null;
  }

  const api: FormApi<AttachmentsDto> = {
    rows: [
      {
        input: [
          {
            photos: {
              type: "fileInput",
              options: { label: "Photos", prependIcon: "mdi-image-multiple", multiple: true, chips: true },
              validation: { mimes: ["image/*"] },
            },
            _responsive: { sm: 12, md: 6 },
          },
          {
            cv: {
              type: "fileInput",
              options: { label: "CV (PDF)", prependIcon: "mdi-file-pdf-box" },
              validation: { required: true, mimes: ["application/pdf"] },
            },
            _responsive: { sm: 12, md: 6 },
          },
        ],
      },
    ],
    submit: {
      options: { text: "Upload", color: "primary", prependIcon: "mdi-upload" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="file-input-example" :api="api" />
</template>
