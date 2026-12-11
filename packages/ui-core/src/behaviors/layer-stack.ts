/**
 * Open layers, from bottom to top. Dismiss and Focus trap share one
 * stack so only the top layer reacts. The caller creates it and passes
 * it in. This module never touches the DOM.
 */

export type LayerStack = {
    add(layer: HTMLElement): boolean;
    remove(layer: HTMLElement): void;
    isTop(layer: HTMLElement): boolean;
};

/**
 * Creates an empty stack.
 *
 * `add` returns false when the layer is already stacked, and leaves
 * its place unchanged. `remove` does nothing when the layer is absent.
 */
export function createLayerStack(): LayerStack {
    const layers: HTMLElement[] = [];

    return {
        add(layer: HTMLElement): boolean {
            if (layers.includes(layer)) return false;
            layers.push(layer);
            return true;
        },
        remove(layer: HTMLElement): void {
            const index = layers.indexOf(layer);
            if (index === -1) return;
            layers.splice(index, 1);
        },
        isTop(layer: HTMLElement): boolean {
            return layers[layers.length - 1] === layer;
        },
    };
}
