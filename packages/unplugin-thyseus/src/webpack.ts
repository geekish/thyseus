/**
 * This entry file is for webpack plugin.
 *
 * @module
 */

import { Thyseus } from './index';

/**
 * Webpack plugin
 *
 * @example
 * ```js
 * // webpack.config.js
 * import Thyseus from '@thyseus/unplugin-thyseus/webpack'
 *
 * export default {
 *   plugins: [Thyseus()],
 * }
 * ```
 */
const webpack = Thyseus.webpack as typeof Thyseus.webpack;
export default webpack;
export { webpack as 'module.exports' };
