import type { FilePreview } from "./input.js";

/** A file picked in the fileUpload dialog, not uploaded yet. */
export interface UploadedFile {
  id: string;
  file: File;
}

/** Anything shown in the fileUpload gallery. */
export type GalleryFile = UploadedFile | FilePreview;

export interface FileUploadToolbarProps {
  previewFiles: FilePreview[];
  /** The field's validation error message. */
  errors?: string;
}

export interface FileUploadGalleryProps {
  images: FilePreview[];
  uploadedFiles: UploadedFile[];
}

export interface FileUploadThumbnailProps {
  /** A picked `File`, or the URL of an uploaded one. */
  img: File | string;
  /** `false` for a picked file that is not uploaded yet. Default `true`. */
  uploaded?: boolean;
}
