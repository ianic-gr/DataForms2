import { defineAsyncComponent } from "vue";
import type { App, Plugin } from "vue";
import defu from "defu";
import type { DataformsPluginOptions, DataformsPluginUserOptions } from "@/types";

export type * from "@/types";

const defaultOptions: DataformsPluginOptions = {
  icons: {
    alert: "mdi-alert-circle",
    close: "mdi-close",
    eye: "mdi-eye",
    eyeOff: "mdi-eye-off",
    information: "mdi-information",
    fileUpload: {
      file: "mdi-file",
      upload: "mdi-upload-circle",
      documentRemove: "mdi-file-document-remove",
      delete: "mdi-delete",
      cloudUpload: "mdi-cloud-upload",
      gallery: {
        plus: "mdi-plus",
        minus: "mdi-minus",
        rotateCCW: "mdi-rotate-left",
        rotateCW: "mdi-rotate-right",
      },
    },
    alias: {
      translate: "mdi-translate-variant",
    },
  },
};

const dataforms: Plugin<[DataformsPluginUserOptions?]> = {
  install(app: App, options?: DataformsPluginUserOptions) {
    app.provide("dataformsPluginOptions", defu(options, defaultOptions) as DataformsPluginOptions);

    // Register a global component
    app.component(
      "DataForm",
      defineAsyncComponent(() => import("../components/form/index.vue"))
    );

    app.component(
      "DataFormInput",
      defineAsyncComponent(() => import("../components/subLayout/input/index.vue"))
    );

    app.component(
      "DataFormInputErrors",
      defineAsyncComponent(() => import("../components/subLayout/input/errors/index.vue"))
    );
  },
};

export default dataforms;
