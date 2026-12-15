<script setup lang="ts">
  import type { AliasTranslations, FormApi } from "@/types";
  import Alias from "@/components/examples/dynamic/alias/index.vue";
  import Map from "@/components/examples/dynamic/Map.vue";

  interface LocationDto {
    /** Filled by the Alias component. */
    pop: Partial<AliasTranslations>;
    whereAMI: string;
    /** A string when typed, a number when set by dragging the map marker. */
    latitude: number | string;
    longitude: number | string;
  }

  const api: FormApi<LocationDto> = {
    rows: [
      {
        input: [
          {
            pop: {
              type: "dynamic",
              options: {
                label: "hello",
                default: {
                  el: "",
                  en: "",
                },
              },
              validation: "requiredAlias",
              component: Alias,
            },

            whereAMI: {
              options: {
                label: "Where am i?",
                "persistent-hint": true,
              },
              validation: "required",
            },
          },
        ],
        dynamic: {
          component: Map,
          fields: [
            {
              latitude: {
                options: {
                  label: "Latitude",
                  default: "40.634929113599355",
                  "persistent-hint": true,
                },
                validation: "required",
              },
              _responsive: {
                sm: 12,
                md: 6,
              },
            },
            {
              longitude: {
                options: {
                  label: "Longitude",
                  default: "22.909068872420296",
                  "persistent-hint": true,
                },
                validation: "required",
              },
              _responsive: {
                sm: 12,
                md: 6,
              },
            },
          ],
        },
      },
    ],
    submit: {
      options: {
        text: "Save",
        color: "primary",
      },
      click(data) {
        console.log("data: ", data);
      },
    },
  };
</script>

<template>
  <DataForm id="dynamic-components-form" :api="api" />
</template>
