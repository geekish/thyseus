/**
 * This entry file is for Vite plugin.
 *
 * @module
 */

import { Thyseus } from './index';

/**
 * Vite plugin
 *
 * @example
 * ```ts
 * // vite.config.ts
 * import Thyseus from '@thyseus/unplugin-thyseus/vite'
 *
 * export default defineConfig({
 *   plugins: [Thyseus()],
 * })
 * ```
 */
const vite = Thyseus.vite as typeof Thyseus.vite;
export default vite;
export { vite as 'module.exports' };
