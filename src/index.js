/**
 * Host entry for Better Markdown Reading.
 *
 * The feature lives in the browser client: it registers an enhanced Markdown
 * document renderer with the right-sidebar preview. The Host half is a plain
 * Cordis plugin marker so the bundle can be composed by any DSH profile.
 */

export const name = 'better-markdown-reading'

/** Host activation is intentionally empty; all code runs in the Web client. */
export function apply() {}
