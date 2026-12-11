/**
 * Declares a Behavior: the state it reads, the Changes it makes, and the
 * attributes and listeners for one Part. Calling it does the work.
 * Importing this module does not.
 */

/** Attributes and listeners a Behavior gives one Part. */
export type PartBindings = {
    readonly attributes: Readonly<Record<string, string>>;
    readonly listeners: Readonly<Record<string, (event: Event) => void>>;
};

export type BehaviorDefinition<Input> = {
    readonly reads: readonly string[];
    readonly changes: readonly string[];
    connect(input: Input & { readonly server: boolean }): PartBindings;
};

export type Behavior<Input> = {
    (input: Input): PartBindings;
    readonly reads: readonly string[];
    readonly changes: readonly string[];
};

/**
 * Returns a function that binds the Behavior to a Part.
 *
 * On the server the binding has attributes only. Listeners are empty
 * because there is no document to attach them to.
 */
export function defineBehavior<Input>(
    definition: BehaviorDefinition<Input>,
): Behavior<Input> {
    function behavior(input: Input): PartBindings {
        const server = typeof document === "undefined";
        const bindings = definition.connect({ ...input, server });
        if (!server) return bindings;
        return { attributes: bindings.attributes, listeners: {} };
    }
    return Object.assign(behavior, {
        reads: definition.reads,
        changes: definition.changes,
    });
}
