/*
 * The <img> needs a src the browser will never fetch: `display: none` does not prevent a
 * download, so a plain <img> hidden below md still costs phones the full asset. The artwork
 * therefore hangs off a <source> whose media query fails below 768px, leaving this 1x1 GIF —
 * inline, so zero requests — as the fallback nobody ever sees.
 */
export const TRANSPARENT_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
