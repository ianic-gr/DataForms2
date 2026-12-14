import type { AnyRecord, Column, InputSlot, RowSet, SlotSource, SubLayoutItem } from "@/types";
import { columnFields } from "@/utils/columnFields";

export function useSlotsPrepare() {
  const getApiSlots = (api: SlotSource | undefined): InputSlot[] => {
    const items: Array<Column | RowSet> = [];

    if (api && api.tabs && api.tabs.items) {
      api.tabs.items.forEach((item) => {
        items.push(...(item?.input ?? []));

        item.inputGroups?.forEach((inputGroup) => {
          items.push(...(inputGroup?.input ?? []));
        });
      });
    }

    if (api && api.accordion && api.accordion.items) {
      api.accordion.items.forEach((item) => {
        items.push(...(item?.input ?? []));

        item.inputGroups?.forEach((inputGroup) => {
          items.push(...(inputGroup?.input ?? []));
        });
      });
    }

    if (api && api.input) {
      api.input.forEach((item) => {
        items.push(item);
      });

      api.inputGroups?.forEach((inputGroup) => {
        items.push(...(inputGroup?.input ?? []));
      });
    }

    return [
      ...new Set(
        Object.values(items)
          .flatMap((item): AnyRecord[] => {
            if (item instanceof Array) {
              return item.flatMap((innerItem) => Object.values(innerItem));
            } else {
              return Object.values(item);
            }
          })
          .flatMap((obj): InputSlot[] => {
            if (Object.prototype.hasOwnProperty.call(obj, "itemSlots")) {
              return obj.itemSlots;
            } else {
              return [];
            }
          })
      ),
    ];
  };
  const subLayoutSlots = (row: SubLayoutItem[]): InputSlot[] => {
    const subLayoutSlots: InputSlot[] = [];

    row.forEach((col) => {
      subLayoutSlots.push(...getApiSlots(col));
    });

    return subLayoutSlots;
  };

  const slots = (inputs: Column[] | undefined): InputSlot[] => {
    const slots: InputSlot[] = [];

    if (inputs && inputs.length) {
      inputs.map((col) =>
        Object.values(columnFields(col))
          .filter((input) => input.itemSlots)
          .forEach((input) => slots.push(...input.itemSlots!))
      );
    }
    return slots;
  };

  return {
    getApiSlots,
    subLayoutSlots,
    slots,
  };
}
