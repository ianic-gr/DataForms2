<script setup lang="ts">
  import type { FormApi } from "@/types";
  import Map from "@/components/examples/dynamic/Map.vue";

  interface LocationDto {
    place: string;
    /** A string when typed, a number when set by dragging the marker. */
    latitude: number | string;
    longitude: number | string;
  }

  const api: FormApi<LocationDto> = {
    rows: [
      {
        input: [
          {
            place: { options: { label: "Place name", prependIcon: "mdi-map-marker" }, validation: "required" },
          },
        ],
      },
      {
        // the component receives `id` (form id), `fields` and the other keys as props
        dynamic: {
          component: Map,
          fields: [
            {
              latitude: { options: { label: "Latitude", default: "40.6349" }, validation: "required" },
              _responsive: { sm: 12, md: 6 },
            },
            {
              longitude: { options: { label: "Longitude", default: "22.9090" }, validation: "required" },
              _responsive: { sm: 12, md: 6 },
            },
          ],
        },
      },
    ],
    submit: {
      options: { text: "Save", color: "primary" },
      click: (formData) => console.log(formData),
    },
  };
</script>

<template>
  <DataForm id="dynamic-row-example" :api="api" />
</template>
