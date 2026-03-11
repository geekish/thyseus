import { defineConfig } from 'tsdown';

export default defineConfig({
	name: 'thyseus_transformer_unplugin',
	entry: 'src/*.ts',
	dts: true,
	external: ['@thyseus/typescript-transformer', 'typescript', 'unplugin'],
	outputOptions: {
		exports: 'named',
		globals: {
			'@thyseus/typescript-transformer': 'thyseus_ts_transformer',
			typescript: 'ts',
		},
	},
});
