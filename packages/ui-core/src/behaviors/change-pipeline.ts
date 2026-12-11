/**
 * The one change pipeline. A Change is recorded only when the next value
 * is not identical to the current one. A callback can cancel it. Cancelling
 * leaves the state as it was and still records the Origin.
 */

export type Origin = "user" | "agent" | "editor";

export type Change = {
    readonly origin: Origin;
    readonly name: string;
    readonly previous: unknown;
    readonly value: unknown;
    readonly cancelled: boolean;
};

export type ChangeCallback = (change: Change) => false | void;

export type ChangePipeline = {
    get(name: string): unknown;
    commit(name: string, value: unknown, origin: Origin): Change | undefined;
    subscribe(callback: ChangeCallback): () => void;
    records(): readonly Change[];
};

const origins = new Set<Origin>(["user", "agent", "editor"]);

/**
 * Creates a pipeline whose state starts as a copy of `initial`.
 *
 * @throws {Error} When `origin` is not `user`, `agent`, or `editor`.
 */
export function createChangePipeline(
    initial: Record<string, unknown>,
): ChangePipeline {
    let state: Record<string, unknown> = { ...initial };
    const log: Change[] = [];
    const callbacks: ChangeCallback[] = [];

    return {
        get(name: string): unknown {
            return state[name];
        },
        commit(
            name: string,
            value: unknown,
            origin: Origin,
        ): Change | undefined {
            if (!origins.has(origin)) {
                throw new Error(
                    `Origin "${String(origin)}" is not user, agent, or editor.`,
                );
            }
            const previous = state[name];
            if (Object.is(previous, value)) return undefined;
            const proposed: Change = {
                origin,
                name,
                previous,
                value,
                cancelled: false,
            };
            let cancelled = false;
            for (const callback of callbacks) {
                if (callback(proposed) === false) cancelled = true;
            }
            const change: Change = { ...proposed, cancelled };
            log.push(change);
            if (!cancelled) state = { ...state, [name]: value };
            return change;
        },
        subscribe(callback: ChangeCallback): () => void {
            callbacks.push(callback);
            return () => {
                const remaining = callbacks.filter((item) => item !== callback);
                callbacks.splice(0, callbacks.length, ...remaining);
            };
        },
        records(): readonly Change[] {
            return [...log];
        },
    };
}
