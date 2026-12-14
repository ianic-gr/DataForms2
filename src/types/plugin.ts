import type { DeepPartial } from "./common.js";

export interface DataformsIcons {
  alert: string;
  close: string;
  eye: string;
  eyeOff: string;
  information: string;
  fileUpload: {
    file: string;
    upload: string;
    documentRemove: string;
    delete: string;
    cloudUpload: string;
    gallery: {
      plus: string;
      minus: string;
      rotateCCW: string;
      rotateCW: string;
    };
  };
  alias: {
    translate: string;
  };
}

/** The resolved plugin options, provided as `"dataformsPluginOptions"`. */
export interface DataformsPluginOptions {
  icons: DataformsIcons;
}

/** Options accepted by `app.use(DataForms, options)`; merged over the defaults. */
export type DataformsPluginUserOptions = DeepPartial<DataformsPluginOptions>;
