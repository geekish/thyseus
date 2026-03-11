import { defineConfig } from 'tsdown';

export default defineConfig({
	name: 'thyseus_math',
	entry: 'src/index.ts',
	format: 'es',
	dts: true,
	outputOptions: {
		exports: 'named',
	},
});
