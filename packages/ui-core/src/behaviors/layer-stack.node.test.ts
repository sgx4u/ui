import { expect, test } from "vitest";
import { createLayerStack } from "./layer-stack.js";

test("a stack orders layers and ignores a second add or a missing remove", () => {
    const stack = createLayerStack();
    const lower = {} as HTMLElement;
    const upper = {} as HTMLElement;

    expect(stack.isTop(lower)).toBe(false);
    expect(stack.add(lower)).toBe(true);
    expect(stack.add(lower)).toBe(false);
    expect(stack.isTop(lower)).toBe(true);
    expect(stack.add(upper)).toBe(true);
    expect(stack.isTop(lower)).toBe(false);
    expect(stack.isTop(upper)).toBe(true);

    stack.remove(lower);
    expect(stack.isTop(upper)).toBe(true);
    stack.remove(upper);
    expect(stack.isTop(upper)).toBe(false);
    stack.remove(upper);
    expect(stack.isTop(lower)).toBe(false);
});
