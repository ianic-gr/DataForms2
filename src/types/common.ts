/** A plain object with arbitrary keys, e.g. props forwarded to a Vuetify component. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyRecord = Record<string, any>;

/** Recursively makes every property optional. */
export type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };

/** A value or a promise of it. */
export type MaybePromise<T> = T | Promise<T>;
