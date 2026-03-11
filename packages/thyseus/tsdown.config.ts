import { defineConfig } from 'tsdown';

export default defineConfig({
	name: 'thyseus',
	entry: 'src/index.ts',
	format: 'es',
	dts: true,
	external: ['esm-env'],
	outputOptions: {
		exports: 'named',
		globals: {
			'esm-env': 'esm_env',
		},
	},
});
