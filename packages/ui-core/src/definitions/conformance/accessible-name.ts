/**
 * The accessible name of an element, from `aria-label`, then
 * `aria-labelledby`, then its text. Shared by the pattern checks.
 */

export function accessibleName(element: Element): string {
    const labelled = element.getAttribute("aria-label");
    if (labelled !== null && labelled.trim() !== "") return labelled.trim();
    const fromIds = nameFromIds(element);
    if (fromIds !== "") return fromIds;
    const text = element.textContent;
    if (text === null) return "";
    return text.replace(/\s+/g, " ").trim();
}

function nameFromIds(element: Element): string {
    const ids = element.getAttribute("aria-labelledby");
    if (ids === null || ids.trim() === "") return "";
    return ids
        .trim()
        .split(/\s+/)
        .map(
            (id) => element.ownerDocument.getElementById(id)?.textContent ?? "",
        )
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
}
