/**
 * A Definition was rejected. `componentName` is the name from the
 * input, or `(unnamed)` when that name is empty.
 */
export class DefinitionError extends Error {
    readonly componentName: string;

    constructor(componentName: string, detail: string) {
        super(`Component "${componentName}" ${detail}`);
        this.name = "DefinitionError";
        this.componentName = componentName;
    }
}
