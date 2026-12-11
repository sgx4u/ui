import { expect, test } from "vitest";
import { createChangePipeline } from "./change-pipeline.js";

test("a Change carries its Origin, and an identical value is not a Change", () => {
    const pipeline = createChangePipeline({ count: 0 });
    const first = pipeline.commit("count", 1, "user");
    expect(first).toMatchObject({
        origin: "user",
        name: "count",
        previous: 0,
        value: 1,
        cancelled: false,
    });
    expect(pipeline.get("count")).toBe(1);
    expect(pipeline.commit("count", 1, "agent")).toBeUndefined();
    expect(pipeline.records()).toEqual([first]);
});

test("a callback can cancel a Change, which leaves state unchanged and records the Origin", () => {
    const pipeline = createChangePipeline({ open: false });
    const stop = pipeline.subscribe((change) => {
        if (change.origin === "agent") return false;
        return undefined;
    });
    const cancelled = pipeline.commit("open", true, "agent");
    expect(cancelled?.cancelled).toBe(true);
    expect(pipeline.get("open")).toBe(false);
    expect(pipeline.records()[0]?.origin).toBe("agent");

    const applied = pipeline.commit("open", true, "editor");
    expect(applied?.cancelled).toBe(false);
    expect(pipeline.get("open")).toBe(true);

    stop();
    stop();
    pipeline.commit("open", false, "agent");
    expect(pipeline.get("open")).toBe(false);
});

test("an unknown Origin is rejected", () => {
    const pipeline = createChangePipeline({});
    expect(() => pipeline.commit("count", 1, "system" as "user")).toThrow(
        'Origin "system" is not user, agent, or editor.',
    );
});
