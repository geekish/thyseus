/**
 * This entry file is for Rollup plugin.
 *
 * @module
 */

import { Thyseus } from './index';

/**
 * Rollup plugin
 *
 * @example
 * ```ts
 * // rollup.config.js
 * import Thyseus from '@thyseus/unplugin-thyseus/rollup'
 *
 * export default {
 *   plugins: [Thyseus()],
 * }
 * ```
 */
const rollup = Thyseus.rollup as typeof Thyseus.rollup;
export default rollup;
export { rollup as 'module.exports' };
