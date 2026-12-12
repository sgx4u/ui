/**
 * Undo and redo store the JSON Patch of a Batch and its inverse.
 * A new applied Batch clears redo. The caller chooses the limit.
 */

import type { Origin } from "../behaviors/change-pipeline.js";
import { PageError } from "./page-document.js";
import type { PageDocument } from "./page-document.js";
import { pageDocumentProblem, type MutableDocument } from "./page-document.js";
import { applyJsonPatch, type JsonPatch } from "./operations.js";

export type HistoryEntry = {
    readonly origin: Origin;
    readonly forward: readonly JsonPatch[];
    readonly inverse: readonly JsonPatch[];
};

export type PageHistory = {
    readonly limit: number;
    readonly undo: readonly HistoryEntry[];
    readonly redo: readonly HistoryEntry[];
};

export type HistoryOutcome = {
    readonly document: PageDocument;
    readonly history: PageHistory;
    readonly result:
        | { readonly ok: true; readonly origin: Origin }
        | { readonly ok: false; readonly reason: string };
};

/**
 * An empty undo stack and an empty redo stack.
 *
 * @throws {PageError} When `limit` is not a whole number from 1.
 */
export function createPageHistory(limit: number): PageHistory {
    if (!Number.isInteger(limit) || limit < 1) {
        throw new PageError("history limit must be a whole number from 1");
    }
    return { limit, undo: [], redo: [] };
}

/**
 * Applies the inverse of the latest Batch. Pass `origin` to undo only
 * when that Batch was recorded with the same Origin.
 */
export function undoBatch(
    document: PageDocument,
    history: PageHistory,
    options?: { readonly origin?: Origin },
): HistoryOutcome {
    return stepHistory(document, history, "undo", options?.origin);
}

/**
 * Applies the forward patch of the latest undone Batch.
 */
export function redoBatch(
    document: PageDocument,
    history: PageHistory,
): HistoryOutcome {
    return stepHistory(document, history, "redo");
}

export function historyProblem(history: PageHistory): string | undefined {
    if (!Number.isInteger(history.limit) || history.limit < 1) {
        return "the history is not valid";
    }
    if (!Array.isArray(history.undo) || !Array.isArray(history.redo)) {
        return "the history is not valid";
    }
    return undefined;
}

export function originProblem(origin: unknown): string | undefined {
    if (origin === "user" || origin === "agent" || origin === "editor") {
        return undefined;
    }
    return "origin must be user, agent, or editor";
}

function stepHistory(
    document: PageDocument,
    history: PageHistory,
    direction: "undo" | "redo",
    origin?: Origin,
): HistoryOutcome {
    const invalid = pageDocumentProblem(document);
    if (invalid !== undefined) {
        return failed(document, history, invalid);
    }
    const broken = historyProblem(history);
    if (broken !== undefined) return failed(document, history, broken);
    const stack = direction === "undo" ? history.undo : history.redo;
    if (stack.length === 0) {
        return failed(
            document,
            history,
            direction === "undo"
                ? "there is nothing to undo"
                : "there is nothing to redo",
        );
    }
    const entry = stack[stack.length - 1] as HistoryEntry;
    if (!validEntry(entry)) {
        return failed(document, history, "the history is not valid");
    }
    if (origin !== undefined) {
        const originReason = originProblem(origin);
        if (originReason !== undefined) {
            return failed(document, history, originReason);
        }
        if (entry.origin !== origin) {
            return failed(
                document,
                history,
                `the latest Batch is from "${entry.origin}"`,
            );
        }
    }
    const working = structuredClone(document) as MutableDocument;
    applyJsonPatch(
        working,
        direction === "undo" ? entry.inverse : entry.forward,
    );
    const kept = stack.slice(0, -1);
    const other = direction === "undo" ? history.redo : history.undo;
    return {
        document: working,
        history: {
            limit: history.limit,
            undo: direction === "undo" ? kept : [...other, entry],
            redo: direction === "redo" ? kept : [...other, entry],
        },
        result: { ok: true, origin: entry.origin },
    };
}

function validEntry(entry: HistoryEntry): boolean {
    if (entry === null || typeof entry !== "object" || Array.isArray(entry)) {
        return false;
    }
    if (originProblem(entry.origin) !== undefined) return false;
    return Array.isArray(entry.forward) && Array.isArray(entry.inverse);
}

function failed(
    document: PageDocument,
    history: PageHistory,
    reason: string,
): HistoryOutcome {
    return { document, history, result: { ok: false, reason } };
}
