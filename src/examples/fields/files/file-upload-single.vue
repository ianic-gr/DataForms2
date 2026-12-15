<script setup lang="ts">
  import type { FormApi } from "@/types";

  interface KmlDto {
    kml: File | null;
  }

  const api: FormApi<KmlDto> = {
    rows: [
      {
        input: [
          {
            kml: {
              type: "fileUpload",
              options: { label: "KML / KMZ file", clearable: true },
              preview: null,
              validation: {
                mimes: [
                  "application/zip",
                  "text/xml",
                  "application/xml",
                  "application/vnd.google-earth.kml+xml",
                  "application/vnd.google-earth.kmz",
                ],
              },
            },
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
  <DataForm id="file-upload-single-example" :api="api" />
</template>
