/** Attributes and listeners a Behavior gives one Part. */
export type PartBindings = {
    readonly attributes: Readonly<Record<string, string>>;
    readonly listeners: Readonly<Record<string, (event: Event) => void>>;
};
