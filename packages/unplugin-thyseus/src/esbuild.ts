/**
 * This entry file is for esbuild plugin.
 *
 * @module
 */

import { Thyseus } from './index';

/**
 * Esbuild plugin
 *
 * @example
 * ```ts
 * import { build } from 'esbuild'
 * import Thyseus from '@thyseus/unplugin-thyseus/esbuild'
 *
 * build({ plugins: [Thyseus()] })
```
 */
const esbuild = Thyseus.esbuild as typeof Thyseus.esbuild;
export default esbuild;
export { esbuild as 'module.exports' };
