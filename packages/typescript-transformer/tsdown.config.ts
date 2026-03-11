import { defineConfig } from 'tsdown';

export default defineConfig({
	name: 'thyseus_ts_transformer',
	entry: 'src/index.ts',
	format: 'es',
	dts: true,
	external: ['typescript'],
	outputOptions: {
		exports: 'named',
		globals: {
			typescript: 'ts',
		},
	},
});
