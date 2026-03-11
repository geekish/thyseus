/**
 * This entry file is for Rspack plugin.
 *
 * @module
 */

import { Thyseus } from './index';

/**
 * Rspack plugin
 *
 * @example
 * ```js
 * // rspack.config.js
 * import Thyseus from '@thyseus/unplugin-thyseus/rspack'
 *
 * export default {
 *   plugins: [Thyseus()],
 * }
 * ```
 */
const rspack = Thyseus.rspack as typeof Thyseus.rspack;
export default rspack;
export { rspack as 'module.exports' };
