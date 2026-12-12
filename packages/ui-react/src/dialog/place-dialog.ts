/**
 * One stack for every Dialog on the page, so only the top layer
 * reacts. A nested Dialog is placed above its ancestor.
 */

import { createLayerStack } from "@sgx4u/ui";
import type { LayerStack } from "@sgx4u/ui";

export const dialogStack: LayerStack = createLayerStack();

/**
 * Puts `layer` above its ancestor dialogs and below dialogs inside it.
 */
export function placeDialog(layer: HTMLElement): void {
    const family = [layer, ...nestedDialogs(layer)];
    for (const item of family) dialogStack.remove(item);
    for (const item of family) dialogStack.add(item);
}

export function nestedDialogs(layer: HTMLElement): HTMLElement[] {
    return [...layer.querySelectorAll("[data-ui-dialog]")] as HTMLElement[];
}
