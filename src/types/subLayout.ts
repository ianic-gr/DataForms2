import type { AnyRecord } from "./common.js";
import type { FormRow, SubLayoutItem } from "./api.js";

/** Props of the tabs / accordion components. */
export interface SubLayoutProps {
  id: string;
  items: SubLayoutItem[];
  options?: AnyRecord;
}

/** Anything whose fields may forward slots: a form row or a tab/accordion item. */
export type SlotSource = Pick<FormRow, "tabs" | "accordion" | "input"> & Pick<SubLayoutItem, "inputGroups">;
