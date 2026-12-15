// lib/locale/index.d.ts

/** DataForms UI strings. Register them under the `$dataforms` key of your vue-i18n messages. */
export interface DataformsLocaleMessages {
  global: {
    submit: string;
    cancel: string;
  };
  select: {
    selectAll: string;
  };
  fileUpload: {
    upload: string;
    readyToUpload: string;
    noFilesUploadedYet: string;
    canUploadMultiple: string;
    fileNotUploadedYet: string;
    removeSelectedFiles: string;
    /** `{size}` is replaced with the max file size. */
    maxFileSizeError: string;
    selected: {
      singular: string;
      plural: string;
    };
  };
  validation: {
    requiredAlias: string;
    arrayRequired: string;
    uuidRequired: string;
  };
}

export const el: DataformsLocaleMessages;
export const en: DataformsLocaleMessages;
export const de: DataformsLocaleMessages;
export const pt: DataformsLocaleMessages;
