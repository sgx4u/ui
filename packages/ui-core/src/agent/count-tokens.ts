/**
 * Counts tokens with this package's fixed splitter. A token is a run
 * of letters and digits, or one other non-whitespace character.
 * Whitespace is not a token. No model tokenizer is installed.
 */

export function countTokens(text: string): number {
    const matches = text.match(/[A-Za-z0-9]+|[^\sA-Za-z0-9]/g);
    return matches === null ? 0 : matches.length;
}
