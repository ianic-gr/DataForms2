// Utilities
import { defineStore } from "pinia";
import { ref } from "vue";
import type { SideMenuItem } from "@/types";

export const useSideMenuStore = defineStore("sideMenuStore", () => {
  const menu = ref<SideMenuItem[]>([]);

  return {
    menu,
  };
});
