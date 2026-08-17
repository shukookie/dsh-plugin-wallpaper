/**
 * dsh-plugin-wallpaper host entry.
 *
 * All wallpaper behavior lives in the browser half (client/client.js):
 * the sidebar picker, local image upload, the dim slider, and the
 * next-wallpaper button. This host half exists to anchor the loader entry
 * so the web client serves the client bundle declared in package.json
 * (`dsh.client`).
 */

export const name = 'dsh-wallpaper';

export function apply() {
  // Client-only plugin: nothing to register host-side.
}
