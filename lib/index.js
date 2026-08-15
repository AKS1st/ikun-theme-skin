/**
 * ikun-theme-skin — host half.
 *
 * Intentionally a no-op loader entry: the whole feature lives in the browser
 * half (`./client`), which DSH's dsh-client-modules picks up through the
 * package's `dsh.client` declaration — the same shape as the shipped ui-*
 * packages.
 */

/** Host loader entry for the browser implementation exported from `./client`. */
export function apply() {}
