/**
 * This entry file is for Rolldown plugin.
 *
 * @module
 */

import { Thyseus } from './index';

/**
 * Rolldown plugin
 *
 * @example
 * ```ts
 * // rolldown.config.js
 * import Thyseus from '@thyseus/unplugin-thyseus/rolldown'
 *
 * export default {
 *   plugins: [Thyseus()],
 * }
 * ```
 */
const rolldown = Thyseus.rolldown as typeof Thyseus.rolldown;
export default rolldown;
export { rolldown as 'module.exports' };
