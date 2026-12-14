import { useFieldType } from "@/composables/useFieldType";
import moment from "moment";
import type { Moment, MomentInput } from "moment";
import type { FieldTypeProps, TempDate } from "@/types";

export function useDateTimeFieldType(props: FieldTypeProps) {
  // Base field type setup
  const _useFieldType = useFieldType(props);
  const { field } = _useFieldType;

  const defaultDateFormat = "MM-DD-YYYY";
  const defaultTimeFormat = "HH:mm";

  const tempDate = ref<TempDate>("");
  const tempTime = ref<string | null>("");
  const isInitializing = ref(false);
  const isFirstSync = ref(true);

  const format = computed<string>(() => props.options?.returnFormat ?? `${defaultDateFormat} ${defaultTimeFormat}`);
  const dateFormat = computed<string>(() => format.value.split(" ")[0] ?? defaultDateFormat);
  const displayFormat = computed<string>(() => props.options?.format ?? defaultDateFormat);

  const isMultiple = computed<boolean>(
    () => !!(props.input.type === "datepicker" && props.options?.datepicker && "multiple" in props.options.datepicker)
  );

  const parseDateTime = (value: MomentInput, format: string): Moment | null => {
    const parsed = moment(value, format);
    return parsed.isValid() ? parsed : null;
  };

  const formatDateTime = (value: MomentInput, outputFormat: string) => {
    const parsed = parseDateTime(value, format.value);
    return parsed ? parsed.format(outputFormat) : "";
  };

  const handleMultipleDefaultValue = (defaultVal: unknown) => {
    if (!Array.isArray(defaultVal)) return null;

    if (props.options.datepicker!.multiple === "range" && defaultVal.length === 2) {
      const [startDate, endDate] = defaultVal.map((val: MomentInput) => parseDateTime(val, format.value));
      if (startDate?.isValid() && endDate?.isValid()) {
        const dates: string[] = [];
        let currentDate = startDate.clone();
        while (currentDate.isSameOrBefore(endDate!)) {
          dates.push(currentDate.format(format.value));
          currentDate.add(1, "days");
        }
        return {
          fieldValue: dates,
          tempDateValue: dates.map((date) => parseDateTime(date, format.value)!.toDate()),
        };
      }
    } else {
      const validDates = defaultVal
        .map((val: MomentInput) => {
          const parsedDate = parseDateTime(val, format.value);
          return parsedDate?.isValid() ? parsedDate.format(format.value) : null;
        })
        .filter((v): v is string => Boolean(v));
      return {
        fieldValue: validDates,
        tempDateValue: validDates.map((date) => parseDateTime(date, format.value)!.toDate()),
      };
    }
    return null;
  };

  const syncTempValuesFromField = (value: any) => {
    if (!value) {
      tempDate.value = "";
      tempTime.value = "";
      return;
    }

    isInitializing.value = true;

    if (props.input.type === "dateTimePicker") {
      const parsedDateTime = parseDateTime(value, format.value);
      if (parsedDateTime) {
        tempDate.value = parsedDateTime.toDate();
        tempTime.value = parsedDateTime.format(defaultTimeFormat);
      }
    } else if (isMultiple.value && Array.isArray(value)) {
      if (isFirstSync.value && props.options.datepicker!.multiple === "range" && value.length === 2) {
        const result = handleMultipleDefaultValue(value);
        if (result) {
          const newFieldValue = result.fieldValue;
          const isSame =
            Array.isArray(field.value) &&
            field.value.length === newFieldValue.length &&
            field.value.every((v: unknown, i: number) => v === newFieldValue[i]);

          if (!isSame) {
            field.value = newFieldValue;
          }
          tempDate.value = result.tempDateValue;
        }
      } else {
        tempDate.value = value
          .map((date: MomentInput) => {
            const parsed = parseDateTime(date, format.value);
            return parsed?.isValid() ? parsed.toDate() : null;
          })
          .filter((d: Date | null): d is Date => Boolean(d));
      }
    } else {
      const parsedDate = parseDateTime(value, format.value);
      if (parsedDate) {
        tempDate.value = parsedDate.toDate();
      }
    }

    nextTick(() => {
      isInitializing.value = false;
      isFirstSync.value = false;
    });
  };

  const date = computed({
    get: () => {
      const fieldValue: TempDate | string | string[] = tempDate.value ?? field.value;
      if (!fieldValue) return null;

      if (isMultiple.value && Array.isArray(fieldValue)) {
        return fieldValue
          .map((val: Date | string) => {
            if (val instanceof Date) return val;
            const parsedDate = parseDateTime(val, dateFormat.value);
            return parsedDate?.isValid() ? parsedDate.toDate() : null;
          })
          .filter((d): d is Date => Boolean(d));
      }

      if (fieldValue instanceof Date) return fieldValue;
      const parsedDate = parseDateTime(fieldValue as MomentInput, dateFormat.value);
      return parsedDate?.isValid() ? parsedDate.toDate() : null;
    },
    set: (value: Date | Date[] | null) => {
      if (isInitializing.value) return;

      if (!value) {
        tempDate.value = "";
        field.value = "";
        return;
      }

      if (isMultiple.value && Array.isArray(value)) {
        tempDate.value = value;
        field.value = value.map((val: Date) => moment(val).format(dateFormat.value));
      } else {
        tempDate.value = value;
        if (props.input.type === "dateTimePicker" && tempTime.value) {
          const dateTime = moment(value as Date).format("YYYY-MM-DD") + " " + tempTime.value;
          field.value = moment(dateTime).format(format.value);
        } else {
          field.value = moment(value as Date).format(dateFormat.value);
        }
      }
    },
  });

  const time = computed({
    get: () => {
      if (!field.value) return null;
      const parsedDateTime = parseDateTime(field.value, format.value);
      return parsedDateTime?.isValid() ? parsedDateTime.format(defaultTimeFormat) : null;
    },
    set: (value: string | null) => {
      if (isInitializing.value) return;

      tempTime.value = value;
      if (tempDate.value) {
        const dateTime = moment(tempDate.value as MomentInput).format("YYYY-MM-DD") + " " + value;
        field.value = moment(dateTime).format(format.value);
      }
    },
  });

  const formattedDate = computed(() => {
    if (!field.value) return "";

    if (isMultiple.value && Array.isArray(field.value)) {
      if (field.value.length > 1) {
        if (props.options.datepicker!.multiple === "range") {
          const [startDate, endDate] = [
            parseDateTime(field.value[0], dateFormat.value),
            parseDateTime(field.value[field.value.length - 1], dateFormat.value),
          ];
          return startDate?.isValid() && endDate?.isValid()
            ? `${startDate.format(displayFormat.value)} ~ ${endDate.format(displayFormat.value)}`
            : "";
        }
        return `${field.value.length} Selected`;
      }
      return field.value?.[0] ? formatDateTime(field.value[0], displayFormat.value) : null;
    }

    return formatDateTime(field.value, displayFormat.value);
  });

  const formattedDateTime = computed(() => {
    if (!field.value) return "";
    return formatDateTime(field.value, displayFormat.value);
  });

  watch(field, syncTempValuesFromField, { immediate: true });

  return {
    ..._useFieldType,
    date,
    time,
    formattedDate,
    formattedDateTime,
    dateFormat,
    displayFormat,
    defaultDateFormat,
    defaultTimeFormat,
    handleMultipleDefaultValue,
  };
}
